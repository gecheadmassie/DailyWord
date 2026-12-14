# ዕለታዊ ቃል — Daily Word

Daily Bible verse and advice in Amharic and English, phone wallpapers, and reminders at the times each user chooses.
Live app: https://gecheadmassie.github.io/DailyWord/

## What is in this folder
| File | What it is |
| --- | --- |
| index.html | The app |
| verses.js | The verses, advice and prayers (edit here to add verses) |
| config.js | Reminder server address + public key (fill in during setup) |
| sw.js | Offline support and reminder display |
| manifest.webmanifest, icon-*.png, apple-touch-icon.png | App icon and install info |
| dw-*.woff2, fonts-OFL.txt | Fonts built into the app (free OFL license) |
| wallpaper-1.jpg … wallpaper-31.jpg | Ready-made wallpaper for each day of the month |
| keygen.html | Makes the reminder keys (open once during setup) |
| worker.js | Code to paste into the Cloudflare Worker |
| send-notifications.js | Sends the reminders (run by GitHub Actions) |
| .github/workflows/notify.yml | Runs the sender every 15 minutes |
| LICENSE | Copyright and scripture credits |

## Setup
Follow the setup guide step by step: upload all files, make keys with keygen.html, set up Cloudflare,
add the GitHub secrets, fill in config.js, then switch reminders on in the app.

© 2026 Getachew Ambaye. All rights reserved.
