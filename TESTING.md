# TESTING

This document records local verification steps for the project.

## Unit tests
Commands executed from codebase/:

- npm test

All tests passed.

## Build
Commands executed from codebase/:

- npm run build

Build completed successfully and output was generated in codebase/dist/.

## Notes
- Tests use Vitest with jsdom and React Testing Library.
- Persistent storage uses localStorage; tests clear it before each spec.
