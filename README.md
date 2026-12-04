# caitlinhalla.com

Caitlin Halla's portfolio site: React, TypeScript, Vite and Tailwind.

## Develop

```shell
yarn install
yarn dev
```

`make lint` and `make test-a11y` run the same checks as CI.

## Publish

Open a pull request. When it's merged into `main`, GitHub Actions checks, builds and publishes the site to GitHub Pages at https://caitlinhalla.com. See [.github/workflows/README.md](.github/workflows/README.md) for the one-time Pages and DNS setup.

The `terraform/` directory and the AWS targets in the `Makefile` describe the old S3 + CloudFront hosting. They're kept only to tear that down.
