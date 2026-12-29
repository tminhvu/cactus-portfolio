---
layout: "@/layouts/BlogPost"
title: "shop & shop-server: Full-Stack E-Commerce with React, Express, MongoDB, and JWT"
publishDate: 20 December 2022
description: "Architecture and stack of tminhvu/shop and tminhvu/shop-server — a decoupled React storefront backed by an Express, Mongoose, and JWT REST API."
tags: ["react", "javascript", "mongodb", "web"]
---

[`tminhvu/shop`](https://github.com/tminhvu/shop) and [`tminhvu/shop-server`](https://github.com/tminhvu/shop-server) form a decoupled full-stack e-commerce web application built to practice end-to-end storefront flows — product browsing, cart state, user authentication, and REST API design.

## Use Case

- **Storefront (`shop`)**: Client-side React SPA for browsing products, viewing item details, managing a shopping cart, and signing in.
- **API backend (`shop-server`)**: Stateless Express REST API handling user registration/login, password encryption, JWT token issuance/verification, and MongoDB product/order persistence.

## Tech Stack

| Side | Packages |
| --- | --- |
| Frontend (`tminhvu/shop`) | React `17`, `react-router-dom` v6, `styled-components`, `@material-ui/core` & `@material-ui/icons`, `axios` |
| Backend (`tminhvu/shop-server`) | Node.js, Express `4`, MongoDB + `mongoose` `6`, `jsonwebtoken` (JWT auth), `crypto-js`, `dotenv` |

Splitting the storefront and API into separate repositories kept the REST contract clean and made it straightforward to iterate on frontend styling independently of the Express/MongoDB data layer.
