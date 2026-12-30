import { App } from "aws-cdk-lib";
import { company } from "../app/content/company.ts";
import { DnsStack } from "./dns-stack.ts";
import { SiteStack } from "./site-stack.ts";

const domain = "avsconsultantsllc.com";
// CloudFront only accepts certificates from us-east-1.
const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: "us-east-1",
};

const app = new App();
const dns = new DnsStack(app, "AvsDns", domain, {
  env,
  terminationProtection: true,
});
new SiteStack(app, "AvsSite", {
  env,
  domain,
  zone: dns.zone,
  certificate: dns.certificate,
  alertEmail: company.email,
  // GitHub adds the owner and repository IDs for repositories created after
  // 2026-07-15, so a recreated repository with the same name can't deploy.
  deploySubject:
    "repo:akvedula@93550766/avsconsultantsui@1514642832:ref:refs/heads/main",
});
