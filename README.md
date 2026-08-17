# Global Era RP — Play Test Countdown (No Backend)

This version uses **no Firebase and no backend**.

## Files

- `index.html` — public countdown
- `admin.html` — password-protected admin page
- `script.js` — public countdown logic
- `config.js` — shared launch date/time
- `style.css` — design
- `global-era-bg.png` — supplied background
- `global-era-logo.png` — supplied logo

## Admin password

The admin page currently uses:

`globalera2026`

Open:

`admin.html`

## How changing the launch time works

1. Open `admin.html`.
2. Enter the admin password.
3. Choose the play-test date.
4. Choose the Ghana/Accra time.
5. Tap **Generate New Countdown**.
6. A new `config.js` file downloads.
7. Replace the old `config.js` in the website project.
8. Redeploy/upload the website.

Everyone will then receive the new countdown.

## Important limitation

Because there is deliberately no backend/database, the admin page cannot remotely change the countdown on every visitor's device instantly. The generated `config.js` must be uploaded/redeployed after a change.

## Security note

This is a simple client-side password gate, not strong server-side authentication. Anyone who can inspect the website files could discover the password. It is suitable for a simple admin control page but should not be used to protect sensitive data.

Discord:
https://discord.gg/aSEFdRGSB
