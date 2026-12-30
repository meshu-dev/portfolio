[![CI](https://github.com/meshu-dev/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/meshu-dev/portfolio/actions)&nbsp;&nbsp;
[![Deploy](https://github.com/meshu-dev/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/meshu-dev/portfolio/actions)

Nuxt website for my personal portfolio.

## Setup

This is a frontend app that requires use of the [Portfolio Admin](https://github.com/meshu-dev/portfolio-admin) app.

Download the Porfolio app and then follow the setup guide to get it up and running.

Create the .env file by copying the .env.example file and then filling in the values.

```bash
cp .env.example .env
```

Install the node modules.

```bash
npm install
```

Run the app.

```bash
npm run dev
```

It should be available at [http://localhost:3000](http://localhost:3000).

## Browser tests

The Playwright tests build the app against a fake API, so they don't need Portfolio Admin or a `.env` file.

```bash
npx playwright install chromium # first time only
npm run test:e2e
```
