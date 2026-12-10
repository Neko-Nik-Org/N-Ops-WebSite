# Contributing to N-Ops website

Thanks for helping. Bug reports, fixes, features and documentation improvements are all welcome.
By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

Project-wide guidance (architecture, conventions, how the repositories fit together) lives at
[docs.nops.app/contributing](https://docs.nops.app/contributing).

## Set up

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev   # http://localhost:4321
```

## Before you open a pull request

1. For anything bigger than a small fix, open an issue first so we can agree on the approach.
2. Branch from `main`, and keep one change per pull request.
3. Make sure this passes:

   ```sh
   npm run build
   ```

4. Never put secrets, tokens or real credentials in code, tests, logs or screenshots.
5. Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## Commit messages

A short imperative subject (`Fix retry on expired token`), with details in the body when needed.

## License

By contributing you agree that your work is licensed under the
[GNU GPL v3.0](LICENSE), the same as the project.
