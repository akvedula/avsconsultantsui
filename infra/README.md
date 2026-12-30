# Hosting

Two CDK stacks in `us-east-1`:

- **AvsDns**: Route 53 zone, no-email records, and certificate.
- **AvsSite**: private S3 bucket, CloudFront, site DNS records, the GitHub deploy role, and a $5 monthly budget alert.

GitHub Actions uploads site files on every push to `main`. Changes in `infra/` are deployed by hand.

## First setup

1. Sign in to AWS on the command line and check the account: `aws sts get-caller-identity`.
2. `npx cdk bootstrap aws://ACCOUNT_ID/us-east-1`
3. `npx cdk deploy AvsDns`. It waits for the certificate. While it waits, open Certificate Manager (us-east-1) and add both validation CNAME records in Wix. Wix adds the domain to the host name itself, so leave that part off.
4. `npx cdk deploy AvsSite`. Confirm the outputs.
5. In GitHub, under Settings > Secrets and variables > Actions > Variables, set `AWS_DEPLOY_ROLE_ARN` and `SITE_BUCKET` from the outputs. Rerun CI on `main`.
6. Test the `TestUrl` output.

If AvsSite fails because the GitHub identity provider already exists, the account already has one. Import it in `site-stack.ts` instead of creating it.

## Domain switch

1. In Wix, unassign the domain from the site.
2. Domain Actions > Manage DNS records > Nameservers > Use custom nameservers. Enter two of the `NameServers` from AvsDns.
3. Allow up to 48 hours, then check both `avsconsultantsllc.com` and `www`.

To undo it, choose Reset to Wix and reassign the domain to the site.

## Changes later

Preview with `npx cdk diff`, then `npx cdk deploy AvsDns AvsSite`.
