---
title: How to set up an SSL certificate for a static website using S3 and CloudFront
description: Host a static site on S3, put CloudFront in front of it, and use an ACM certificate with DNS on Cloudflare.
date: 2025-01-26
draft: false
---

_First published on Medium in January 2025. Updated in December 2026: corrected the certificate region and kept the bucket private._

When hosting a static website, it should be served over HTTPS. With AWS S3, CloudFront and AWS Certificate Manager (ACM) you can set up SSL for a static site. This post goes through it step by step.

## 1. Upload the site to S3

**Create a bucket**

- Log in to the AWS Management Console.
- Go to S3 and create a bucket. With CloudFront in front, the name does not have to match your domain.
- Leave "Block all public access" on.

**Upload your files**

- Upload all your static files (`index.html`, CSS, JS).

You don't need to make the files public or turn on "Static website hosting". CloudFront will read the bucket for you.

## 2. Set up CloudFront and request a certificate

CloudFront is the AWS content delivery network (CDN). It serves your content with the SSL certificate.

### Why request the certificate from ACM

ACM can import certificates from other authorities. A Cloudflare origin certificate won't work here though, because it is only meant for traffic between Cloudflare and your server. CloudFront needs a certificate from a publicly trusted authority before it lets you add your own domain names. The simplest way is to request a public one from ACM.

### Create a CloudFront distribution

- In the console, go to CloudFront and create a new distribution.
- Choose your S3 bucket as the origin. Use the bucket itself, not the website endpoint.
- For origin access, use origin access control (OAC), and make sure the bucket policy allows your distribution. Then only CloudFront can read the bucket.
- Set the default root object to `index.html`.

### Request a public certificate

- Go to ACM and switch the region to **US East (N. Virginia), `us-east-1`**. CloudFront only uses certificates from that region, wherever your bucket is.
- Request a public certificate for your domain, for example `example.com` and `www.example.com`.
- ACM gives you CNAME records. Add them at your DNS provider to prove you own the domain.

If you plan to use more subdomains, add `*.example.com` too. The wildcard does not cover `example.com` itself, so keep both.

## 3. Validate the certificate through Cloudflare

If you use Cloudflare for DNS:

**Add the CNAME records**

- Log in to your Cloudflare account.
- Add the CNAME records from ACM.
- **Name**: copy from ACM, for example `_abcde.example.com`.
- **Content**: copy from ACM, for example `_xyz.acm-validations.aws`.

**Turn the proxy off for these records**

- Set them to DNS only (grey cloud). Otherwise ACM can't see the CNAME.

**Wait for validation**

- Go back to ACM and wait for the status to change to Issued. This usually takes a few minutes.

Keep these records in place and DNS only. ACM uses them again to renew the certificate.

## 4. Attach the certificate and your domain

**Update the distribution**

- In CloudFront, open the distribution settings.
- Add your alternate domain names, for example `example.com` and `www.example.com`.
- Select the certificate you validated through ACM.

**Point the domain to CloudFront**

- In Cloudflare, add a CNAME for `example.com` and `www` that points to the distribution's domain name, for example `d1234abcd.cloudfront.net`.
- DNS only is the simplest setup. If you turn the Cloudflare proxy on for these two, set the SSL/TLS mode to Full (strict).

**Test the setup**

- Open your website with the custom domain and check that it loads over HTTPS.

## Conclusion

The main problem is the certificate. It has to come from a publicly trusted authority, and it has to be in `us-east-1`. After that it is DNS records and attaching it to CloudFront.

You can use CloudWatch and the CloudFront dashboard to watch traffic and errors.
