# AKVAMIR: proposal and demos

A commercial proposal with live demos, made for a car wash in Minsk (Shabany, 39B Selitskogo St). The demos are concepts. They were made without the business's involvement.

Live: https://guzerchuk.site/demo/akvamir/

| Path | What it is |
| --- | --- |
| `public/index.html` | Commercial proposal (КП): what we see, the offer, embedded demos, price, timeline |
| `public/site/` | Demo website with online booking, live queue, price list by car class, Hydro Shine, tyre service |
| `public/bot/` | Telegram bot emulator: booking, queue, dry-cleaning photo report, seasonal tyre reminders, master view |
| `public/insta/` | Instagram Direct automation emulator: 24/7 auto-replies, booking in DM, story and comment replies, lead list |
| `public/tokens.css` | Shared design tokens (dark theme, aqua accent, Unbounded + Manrope) |
| `public/img/` | Stock photos from Wikimedia Commons; see `img/CREDITS.txt` for licenses |

Everything is static HTML/CSS/JS with no build step. To run it locally:

```bash
cd public && python3 -m http.server 8080
```

Deploy with `./deploy.sh`.

The sister project for a detailing studio is [presale-studio-demo](https://github.com/guzeradimaz/presale-studio-demo).

Author: Dmitry Guzerchuk, [guzerchuk.site](https://guzerchuk.site), [@guzerchuk](https://t.me/guzerchuk)
