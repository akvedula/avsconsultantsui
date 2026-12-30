import { fileURLToPath } from "node:url";
import { CfnOutput, Duration, Stack, type StackProps } from "aws-cdk-lib";
import { CfnBudget } from "aws-cdk-lib/aws-budgets";
import type { ICertificate } from "aws-cdk-lib/aws-certificatemanager";
import {
  AccessLevel,
  Distribution,
  Function as EdgeFunction,
  FunctionCode,
  FunctionEventType,
  FunctionRuntime,
  HeadersFrameOption,
  HeadersReferrerPolicy,
  HttpVersion,
  PriceClass,
  ResponseHeadersPolicy,
  ViewerProtocolPolicy,
} from "aws-cdk-lib/aws-cloudfront";
import { S3BucketOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import {
  OidcProviderNative,
  Role,
  WebIdentityPrincipal,
} from "aws-cdk-lib/aws-iam";
import {
  AaaaRecord,
  ARecord,
  type IHostedZone,
  RecordTarget,
} from "aws-cdk-lib/aws-route53";
import { CloudFrontTarget } from "aws-cdk-lib/aws-route53-targets";
import { BlockPublicAccess, Bucket } from "aws-cdk-lib/aws-s3";
import type { Construct } from "constructs";

interface SiteStackProps extends StackProps {
  domain: string;
  zone: IHostedZone;
  certificate: ICertificate;
  alertEmail: string;
  /** The GitHub Actions token subject that may upload the site. */
  deploySubject: string;
}

/** The bucket, CloudFront, and the role GitHub Actions uses to upload files. */
export class SiteStack extends Stack {
  constructor(scope: Construct, id: string, props: SiteStackProps) {
    super(scope, id, props);
    const { domain, zone, certificate, alertEmail, deploySubject } = props;

    const bucket = new Bucket(this, "Files", {
      blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
      enforceSSL: true,
      versioned: true,
      lifecycleRules: [{ noncurrentVersionExpiration: Duration.days(30) }],
    });

    const distribution = new Distribution(this, "Cdn", {
      domainNames: [domain, `www.${domain}`],
      certificate,
      // Without this, a request for the root could list the bucket.
      defaultRootObject: "index.html",
      httpVersion: HttpVersion.HTTP2_AND_3,
      priceClass: PriceClass.PRICE_CLASS_100,
      defaultBehavior: {
        // Without LIST, S3 answers 403 instead of 404 for missing files.
        origin: S3BucketOrigin.withOriginAccessControl(bucket, {
          originAccessLevels: [AccessLevel.READ, AccessLevel.LIST],
        }),
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        functionAssociations: [
          {
            eventType: FunctionEventType.VIEWER_REQUEST,
            function: new EdgeFunction(this, "ViewerRequest", {
              runtime: FunctionRuntime.JS_2_0,
              code: FunctionCode.fromFile({
                filePath: fileURLToPath(
                  new URL("./viewer-request.js", import.meta.url),
                ),
              }),
            }),
          },
        ],
        responseHeadersPolicy: new ResponseHeadersPolicy(this, "Headers", {
          securityHeadersBehavior: {
            strictTransportSecurity: {
              accessControlMaxAge: Duration.days(365),
              includeSubdomains: false,
              override: true,
            },
            contentTypeOptions: { override: true },
            frameOptions: {
              frameOption: HeadersFrameOption.DENY,
              override: true,
            },
            referrerPolicy: {
              referrerPolicy:
                HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN,
              override: true,
            },
            contentSecurityPolicy: {
              contentSecurityPolicy:
                "base-uri 'self'; object-src 'none'; frame-ancestors 'none'",
              override: true,
            },
          },
        }),
      },
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 404,
          responsePagePath: "/__spa-fallback.html",
          ttl: Duration.minutes(1),
        },
      ],
    });

    const target = RecordTarget.fromAlias(new CloudFrontTarget(distribution));
    for (const recordName of [domain, `www.${domain}`]) {
      new ARecord(this, `A-${recordName}`, { zone, recordName, target });
      new AaaaRecord(this, `AAAA-${recordName}`, { zone, recordName, target });
    }

    const github = new OidcProviderNative(this, "GitHub", {
      url: "https://token.actions.githubusercontent.com",
      clientIds: ["sts.amazonaws.com"],
    });
    const deployRole = new Role(this, "DeployRole", {
      description: "Lets GitHub Actions on main upload the site files",
      maxSessionDuration: Duration.hours(1),
      assumedBy: new WebIdentityPrincipal(github.oidcProviderArn, {
        StringEquals: {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": deploySubject,
        },
      }),
    });
    bucket.grantRead(deployRole);
    bucket.grantPut(deployRole);
    bucket.grantDelete(deployRole);

    new CfnBudget(this, "Budget", {
      budget: {
        budgetType: "COST",
        timeUnit: "MONTHLY",
        budgetLimit: { amount: 5, unit: "USD" },
      },
      notificationsWithSubscribers: [
        {
          notification: {
            notificationType: "ACTUAL",
            comparisonOperator: "GREATER_THAN",
            threshold: 100,
          },
          subscribers: [{ subscriptionType: "EMAIL", address: alertEmail }],
        },
      ],
    });

    new CfnOutput(this, "SiteBucket", { value: bucket.bucketName });
    new CfnOutput(this, "DeployRoleArn", { value: deployRole.roleArn });
    new CfnOutput(this, "TestUrl", {
      value: `https://${distribution.distributionDomainName}`,
    });
  }
}
