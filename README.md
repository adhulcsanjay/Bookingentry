# Booking Dashboard

A booking entry web app for capturing shipment information. The form includes Sender Details, Receiver Details, and Package Details with validation, auto-calculated shipping cost, and a success toast on submit (no backend).

## Prerequisites

- **Node.js** 18.x or later  
- **npm**, **yarn**, **pnpm**, or **bun**

## Install dependencies

From the project root:

```bash
npm install
```

Or with another package manager:

```bash
yarn install
# or
pnpm install
# or
bun install
```

## Run the project locally

Start the development server:

```bash
npm run dev
```

Or:

```bash
yarn dev
# or
pnpm dev
# or
bun dev
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

To build for production and run the built app:

```bash
npm run build
npm run start
```

## Desktop view

**1. Booking form (Sender, Receiver, Package Details)**

Sender and Receiver sections sit side-by-side; Package Details sits below.

![Desktop view – Booking form](docs/desktop-view-form.png)

**2. Package Details and submission (console log)**

Package section with auto-calculated total and Submit Booking. On submit, the payload is logged to the console and a “Booking Successful” toast is shown.

![Desktop view – Package details and console](docs/desktop-view-console.png)

## Tech stack

- **Next.js** (App Router)
- **React** 19
- **Mantine** (form, notifications, UI)
- **Tailwind CSS**

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Mantine](https://mantine.dev/)
