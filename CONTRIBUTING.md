# Contributing to Lovault

Thank you for helping. Here is how it works:

1. **Fork** this repository, make your change on a branch, and open a **pull request** against `main`.
2. **Keep it small.** One feature or one fix per pull request. Say what it does, why, and how you tested it.
3. **Matei reviews everything.** Nothing is merged automatically. He may ask for changes, merge it, or close it with a reason.
4. **What gets merged ships** in the next Lovault update. Your name goes in the credits unless you ask otherwise.

## Building an app (a feature)

- An app is one folder in `apps/<your-app-name>/`. It holds an `index.html`, plus its own `.js` and `.css` if it needs them, and an `app.json`.
- `app.json` looks like this: `{ "name": "My app", "what": "one line on what it does", "by": "your GitHub name", "icon": "one emoji" }`
- The page runs inside Lovault in a frame, with no network access beyond Lovault itself. No trackers, no remote scripts, no ads.
- Use Lovault's look: a dark blue-black background (`#05080b`), cyan accents (`#2ee6f0`), few words on screen, an × on anything that opens.
- See `apps/hello-lovault/` for a small working example.

## Fixing a bug

- Open an issue with the **Bug** or **Glitch** template: what you did, what happened, what you expected, and a screenshot.
- If you know the fix, describe it, or attach a patch in `fixes/<short-name>.md` with the file and the change.

## Reports from inside Lovault

Bugs and wishes sent with **Report an issue** inside Lovault, or at lovault.app/contribute, arrive here as issues labelled `from-lovault` (every 15 minutes), unless the person kept theirs private. They come without the reporter's name, account or pictures, and with emails, phone numbers, addresses, keys and folder names taken out. Pick one up: say so in a comment, then open a pull request that says `Fixes #<number>`.

## Privacy

This repository is public. The **Privacy guard** takes emails, phone numbers, keys and user-folder names out of issues and comments as they are posted, and marks a pull request `needs-privacy-fix` when it adds one; it is reviewed only once that is gone.

## Rules

- Never commit passwords, API keys, tokens, or anyone's personal data.
- Be kind in issues and reviews.
- By opening a pull request you agree that your contribution may be used in Lovault and shipped to its users.
