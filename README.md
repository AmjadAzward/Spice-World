<div align="center">

![Spice World](assets/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Live_on-Vercel-102e26?style=for-the-badge&logo=vercel)](https://spice-world-lk.vercel.app)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-52669B?style=for-the-badge&logo=php&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-C74634?style=for-the-badge)

**Browse eight product categories from a Sri Lankan wholesaler and request a quote by email.**

[Visit the shop](https://spice-world-lk.vercel.app/shop.html) · [Run locally](#run-locally) · [Deployment](#deployment)

</div>

## Overview

| Version | Features |
| --- | --- |
| [Public storefront](https://spice-world-lk.vercel.app) | Filter the catalog, view product photos and open an email inquiry for current prices and availability. |
| Original PHP application | Customer accounts, inventory management, reports, printable invoices and PHPMailer notifications. These services require a separate backend. |

## Run locally

The storefront needs Node.js 18 or later and Python 3. From the repository root, run

```sh
node build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [localhost:8080](http://127.0.0.1:8080). Rebuild after editing the source files.

## Deployment

Vercel runs `node build.mjs` and publishes only `dist/`. The build uses the product list in `build.mjs` and photos in `assets/img/`. It excludes account pages, PHP scripts and uploaded files.

The original application requires PHP with OCI8, an Oracle database with the client schema, and SMTP credentials. The repository contains no database export. Replace embedded credentials before running that backend.

## Usage

Developed for Spice World. Use is restricted to the client organization. Public redistribution is not licensed.
