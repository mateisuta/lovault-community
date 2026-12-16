# Lovault Community

This is where anyone can help build [Lovault](https://lovault.app): report a bug or a glitch, ask for what you want or need, fix something, or build a new feature.

**Nothing here goes into Lovault by itself.** Every issue and every pull request is read and reviewed by Matei first. Only what he approves is merged and shipped.

## Three ways to help

1. **Report an issue.** You can do this from Lovault itself, with the tool or app *Report an issue* (the ⚑ in the multitool), or on [lovault.app/contribute](https://lovault.app/contribute). You can also open an issue here.
2. **Build a feature as an app.** Every Lovault app is a folder holding one web page. Make yours in [`apps/`](apps/) and open a pull request. See [`apps/README.md`](apps/README.md).
3. **Fix a bug.** Open an issue that says what goes wrong and how you would fix it. If you have a patch, attach it to a pull request in `fixes/`. Lovault's main code is not public yet. Your fix is read, then applied by hand.

## How a contribution gets in

```
you open a pull request  ->  Matei reviews it  ->  approved: merged and shipped in the next Lovault update
                                               ->  changes asked: you update it
                                               ->  declined: closed, with why
```

- `main` is protected. Nobody can push to it, and nothing is merged without Matei's approval.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first pull request.
- Never put a password, a key, a token or anyone's private data in an issue or a pull request.
