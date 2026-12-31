# Parental Control panel

*[Leggi in italiano](README.it.md)*

**An unofficial remote control for [PlayGuard](https://github.com/boreale-labs/PlayGuard)** by [JigSawFr](https://github.com/JigSawFr): a web page to manage play time on a modded Nintendo Switch from any device, phone, tablet or computer.

![Today's time, daily limits and play history](docs/images/panel.png)

*Demo data.*

## Works together with PlayGuard

This panel is a companion to PlayGuard, not a parental control of its own: **without PlayGuard and its remote access it does nothing.** Each part has its job:

| Part | What it does |
|---|---|
| **[PlayGuard](https://github.com/boreale-labs/PlayGuard)** by [JigSawFr](https://github.com/JigSawFr), on the console | Applies the limits, the bedtime, the blocks and the PIN. Receives the orders through its agent, Boréale. **Required** |
| **This panel**, on your phone or computer | Shows PlayGuard's data and sends it your orders. It applies nothing by itself |
| **[Ask for Time](https://github.com/sobraghe/ask-for-time)**, on the console | Lets your child ask for more time. It can only ask: you decide in the panel, and PlayGuard adds the time. Optional |

The three parts talk through your MQTT broker. This is an independent project: for PlayGuard's own questions and problems, go to [its page](https://github.com/boreale-labs/PlayGuard).

## What you can do

- See how much time is left, and what was played today and in the last 14 days.
- Add or take away minutes, or stop play for today.
- Block all games with one button.
- Change the daily limits, the bedtime, the profile and the age filter.
- Manage several consoles from the same page.
- Receive your child's requests for more time as notifications, with the optional [Ask for Time](https://github.com/sobraghe/ask-for-time) app.

![A request for more time in the panel, and the notification settings](docs/images/requests.png)

If the internet is down, the limits keep working: they are stored on the console.

## How it works

```
Panel (your web page)  <->  MQTT broker (flespi)  <->  Boréale agent (on the console)
```

The panel is a single page that runs in the browser. You can use the ready-made one or put a copy where you like. The server only delivers the page: it needs no PHP and no database, and it never receives your data.

You enter the access token when you sign in. It is not in the page or in this repository.

## Try it

Open **[the ready-made panel](https://sobraghe.github.io/parental-control-panel/)** and choose **See a demo**. No console or account is needed.

## Install it

You need a Switch with Atmosphère and PlayGuard 1.4.0 or later, the Boréale agent, and a flespi account (the Free plan can be enough). **You don't need a domain or a web space.** For the page, choose:

| Choice | Good for | Needs |
|---|---|---|
| **[Ready-made panel](https://sobraghe.github.io/parental-control-panel/)** | Starting at once | Nothing |
| **Your own copy on GitHub** | Deciding yourself when it changes | A free GitHub account |
| **Your own web space** | Those who already have one | HTTPS |

**[Follow the guide](docs/GUIDE.md)**: it covers the account, the two limited tokens, the console, the three choices and the first sign-in.

## Languages

English, Italian, French, German, Spanish, Portuguese and Dutch. The original is in Italian: corrections to the other languages are welcome. The panel follows the browser's language, and you can change it on the page.

To add a language, copy and translate [`src/languages/en.json`](src/languages/en.json) and run `python build.py`.

## Good to know

- Anyone who has the panel's token can control the console. Keep it private.
- For now the console's link to the broker works only **without encryption** (port 1883), so its token can be read by whoever controls the network. Use a limited token and avoid public Wi-Fi: [the guide](docs/GUIDE.md) explains how. The link between the panel and the broker is always encrypted.
- Tested with PlayGuard 1.4.0 and a development build of the next version.
- Tested with flespi only. Other brokers may work if they accept encrypted WebSocket connections at `/mqtt`.
- This panel does not replace PlayGuard: it needs it on the console.

## Problems and ideas

This is a young project, tried so far on two consoles. If something does not work or you have a suggestion, open an [issue](https://github.com/sobraghe/parental-control-panel/issues). **Never include tokens or your `link.conf` file.**

Changes come out first as a beta (marked *Pre-release*) and become a normal release once tested.

## Credits and licence

- [PlayGuard](https://github.com/boreale-labs/PlayGuard) and [boreale-link](https://github.com/boreale-labs/boreale-link) by JigSawFr do the real work on the console. This panel contains none of their code.
- [MQTT.js](https://github.com/mqttjs/MQTT.js) connects the page to the broker. Its licence and those of its components are in [THIRD-PARTY.txt](panel/THIRD-PARTY.txt).

The panel is released under the [MIT licence](LICENSE). It is an independent project, not made or endorsed by Nintendo, Boréale or flespi. Nintendo Switch is a trademark of Nintendo.
