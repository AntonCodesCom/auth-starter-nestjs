# Auth Starter NestJS

A starting app for auth-protected solutions.

This is the server-side application built with NestJS.

The client-side application is available in [this repository](https://github.com/AntonCodesCom/auth-starter-rr).

## Getting started

1.  Clone this repository and change to the project directory in your terminal.
2.  Update the `name`, `version` and `license` fields in the `package.json`.
3.  Install dependencies:

        npm install

4.  Configure environment variables, see `.env.example` file for instructions.
5.  Start the application in development watch mode:

        npm run dev

The application should now be running on http://localhost:3000 (or on the port you've set via the `PORT` environment variable).

After this is done you should set up the client-side application.

## End-to-end tests

The end-to-end (E2E) testing infrastructure of this project uses Vitest instead of the default Jest-based infrastructure.

Running E2E tests (in watch mode):

```bash
npm run e2e
```

## Updating project dependencies

1.  Update the outdated dependencies:

        npm update --save

2.  Run tests to make sure nothing is broken.

## Author

Anton "AntonCodes" Bahurinsky

[antoncodes.com](https://antoncodes.com)
