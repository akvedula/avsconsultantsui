import { CfnOutput, Duration, Fn, Stack, type StackProps } from "aws-cdk-lib";
import {
  Certificate,
  CertificateValidation,
} from "aws-cdk-lib/aws-certificatemanager";
import { PublicHostedZone, TxtRecord } from "aws-cdk-lib/aws-route53";
import type { Construct } from "constructs";

/**
 * The domain's DNS and certificate. The first deployment waits until the
 * certificate's validation records are also in Wix, which runs the live DNS
 * until the switch. See infra/README.md.
 */
export class DnsStack extends Stack {
  readonly zone: PublicHostedZone;
  readonly certificate: Certificate;

  constructor(scope: Construct, id: string, domain: string, props: StackProps) {
    super(scope, id, props);

    this.zone = new PublicHostedZone(this, "Zone", { zoneName: domain });

    // The domain sends and receives no email. These tell other mail servers to
    // reject messages that pretend to come from it. Change both before ever
    // using an address at this domain.
    new TxtRecord(this, "RootTxt", {
      zone: this.zone,
      ttl: Duration.hours(1),
      values: [
        "v=spf1 -all",
        "google-site-verification=7nw7D33vzdNycpNTDZ34VgzQQEZPeO1U7AaJCY_sT7c",
      ],
    });
    new TxtRecord(this, "Dmarc", {
      zone: this.zone,
      recordName: "_dmarc",
      ttl: Duration.hours(1),
      values: ["v=DMARC1; p=reject"],
    });

    this.certificate = new Certificate(this, "Certificate", {
      domainName: domain,
      subjectAlternativeNames: [`www.${domain}`],
      validation: CertificateValidation.fromDns(this.zone),
    });

    new CfnOutput(this, "NameServers", {
      value: Fn.join(", ", this.zone.hostedZoneNameServers ?? []),
    });
  }
}
