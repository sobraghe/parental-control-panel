# Parental Control: installation guide

*[Leggi in italiano](GUIDE.it.md)*

A web page to manage, from any device (phone, tablet or computer), the play-time limits set with [PlayGuard](https://github.com/boreale-labs/PlayGuard) on a Nintendo Switch running Atmosphère.

You can see how much time is left and what was played, add or take away minutes, stop play for today, block all games, and change the limits and the bedtime.

It is an independent project, not made or endorsed by Nintendo, Boréale or flespi.

## How it works

```
Panel (your web page)  <->  flespi (the broker)  <->  Boréale agent (on the console)
```

- The **console** sends its status to flespi and receives commands.
- **flespi** passes them on. It is an external service with a Free plan.
- The **panel** is a single page. It runs entirely in the browser: the server only delivers it, and neither receives nor stores your data.

You don't need to open any port on your router. The panel also works away from home.

## What you need

- A Switch with Atmosphère and PlayGuard 1.4.0 or later already set up, with a PIN.
- The **Boréale agent**, which keeps the link up while PlayGuard is closed.
- A flespi account.
- For the page: nothing, a free GitHub account, or a web space with **HTTPS**. [Step 4](#4-choose-where-to-open-the-panel) explains the three choices.

## 1. Create the flespi account

1. Go to [flespi.io](https://flespi.io) and register. The Free plan is enough to start.
2. Protect the account well: anyone who gets in can create more tokens.

flespi deletes Free accounts after 60 days of inactivity. Connections from the console and the panel count as activity, so you don't have to sign in to the site on purpose. If the console stays off for a long time, open the panel now and then.

Before you start:

- The flespi Free plan is meant for trying out the platform, but if its limits suit your personal use, you can use it. Check the [current restrictions](https://flespi.com/kb/how-flespi-pricing-works#restrictions) before you start.
- There is [no uptime guarantee](https://flespi.com/kb/how-flespi-pricing-works#sla): it may be unavailable at times.
- Each family uses **one account**, its own. Don't open more to get around the limits.

## 2. Create the tokens

A token is an access key. You need **two**: one for the console and one for the panel.

**Why two?** One would work, but two make it easier to recover when something goes wrong:

- **You lose your phone, or leave another computer signed in:** delete the panel's token and the console stays connected.
- **Someone finds the console's token:** change only that one and the panel keeps working. It is the more exposed of the two, because it is stored in plain text on the SD card.
- **You notice a strange access:** flespi shows when each token was last used, so you can tell where it came from.

Both can read the data and send commands, so protect them equally. If several people use the panel, create a token for each: you can then remove one person's access.

**Don't use a Master or Standard token**: they open far more than needed. Create **ACL** tokens, which only allow what you list.

### The console's token

1. In the left menu, next to **Tokens**, press **+**.
2. Choose the **MQTT ACL token** template. The duration (**TTL**, 1 year) and the access type (**ACL**) are already set.
3. In **Info**, type `console`.
4. The template has two example rules. Open each one with its arrow and change the **Topic**, leaving the **actions** as they are:

| Rule | Topic | Actions | What it is for |
|---|---|---|---|
| First | `boreale/#` | publish, subscribe | the console's status and commands |
| Second | `homeassistant/status` | subscribe | the agent needs it to connect, even if you don't use Home Assistant |

5. Press **Save** and **copy the key at once**: flespi shows it in full only once.

The red **REST DENIED** label is normal: the token is for messages only.

The duration counts from the last use, so a token in use does not expire.

### The panel's token

Repeat the same steps, with two differences:

- in **Info**, type `panel`;
- keep **only the first rule**, `boreale/#`, and delete the second one with the bin icon.

### Keep the tokens safe

- Don't send them in a chat, publish them or show them in a screenshot.
- **Don't share `config/boreale/link.conf`**: it holds the console's token in plain text.
- If a token ends up in the wrong hands, delete it in flespi and create a new one.

## 3. Connect the console

1. In PlayGuard, go to **Connections › Components** and install the **Boréale agent**.
2. Go to **Connections › Home Assistant › Connect this console**. The menu has this name even if you don't use Home Assistant.
3. Enter:

| Field | Value |
|---|---|
| Broker address | `mqtt.flespi.io` |
| Port | `1883` |
| User | the console's token |
| Password | leave empty |

4. Turn on **Connect to the broker**. After a few seconds the connection reads **Online**.
5. Set **Orders received** to **Carry them out at once**. With the other choices, commands wait for a confirmation on the console or are refused.
6. Turn on **Orders may change the play timer**.
7. If you don't use Home Assistant, you can turn off **Create the device in Home Assistant**. The link works even if you leave it on: the limited token simply does not allow that message.

In **Published data**, choose what to send. To share as little as possible, turn off **Network** and **Serial number**: the panel does not need them.

> **Warning: port 1883 is not encrypted.** The console's token travels to flespi in clear text, and whoever controls the network can read it. This is one more reason to use a limited token and not to connect the console to public Wi-Fi. The encrypted port 8883 does not stay connected for now ([report](https://github.com/boreale-labs/PlayGuard/discussions/931)).

The connection between the panel and flespi is always encrypted.

## 4. Choose where to open the panel

You don't need a domain. In all three cases the page is the same, contains no token, and sends your token only to flespi, over an encrypted connection.

### A. Use the ready-made panel

Open **<https://sobraghe.github.io/parental-control-panel/>**. There is nothing to install, and it always shows the latest stable version.

You are trusting this page with your panel's token: whoever publishes the page can change it, and a new version reaches everyone at once. If you prefer to decide for yourself, choose B or C.

### B. Make your own copy on GitHub

You need a free GitHub account.

1. On [the project's page](https://github.com/sobraghe/parental-control-panel), press **Fork**, then **Create fork**.
2. In your copy, open **Settings › Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then the **main** branch and the **/ (root)** folder. Press **Save**.
4. After a few minutes, open `https://YOUR-NAME.github.io/parental-control-panel/panel/`, with your GitHub name in place of `YOUR-NAME`.

The address is public, but anyone who opens it without a token only sees the sign-in form and the demo. To update, press **Sync fork** in your copy when a new stable version comes out.

### C. Upload it to your web space

1. From the [latest release](https://github.com/sobraghe/parental-control-panel/releases/latest), download `parental-control-panel.zip` and extract the `panel` folder.
2. Upload it to your web space, for example to `https://yoursite.com/panel/`.
3. Open the address and check that it starts with `https://`.

If you change address later, sign in again there and turn the notifications on again: each address keeps its own.

## 5. First sign-in

1. Choose **See a demo** if you want to try it without a console first.
2. Enter the **panel's token**.
3. Tick **Remember on this device** only on a device of your own that is locked with a code: the token stays saved in that browser.
4. Press **Connect**.

The language follows the browser. You can change it on the sign-in page or in **Advanced › Connection**.

To keep it at hand, add the page to your home screen or bookmarks.

### Check that it works

With the console on and a limit set for today, add 5 minutes. **Advanced › Latest commands** must show **done**.

## 6. Let your child ask for more time (optional)

With the [Ask for Time](https://github.com/sobraghe/ask-for-time) app on the console, your child can ask for more minutes and you answer from the phone.

1. Install the app on the console, as its page explains.
2. On the phone, open **Advanced › Requests for more time** and tap **Turn on notifications on this device**. On iPhone and iPad, first add the panel to the Home Screen (in Safari: Share › Add to Home Screen), open it from there and enter the token again.
3. Leave the panel open and start the app once on the console. A confirmation notification arrives.

When a request comes in, tap the notification. The panel suggests the minutes asked for: you can give a different amount, or decline.

Notifications need the file `sw.js` next to `index.html`. The console sends them encrypted: Google, Apple or Mozilla deliver them but cannot read them.

## Good to know

- **If flespi or the internet is down, the limits stay in force:** they are stored on the console, which applies them. Until the link is back, though, you don't see updated data and can't send commands.
- **Console off or asleep:** the panel shows the latest data. Commands for the moment, such as adding time or stopping play, expire after a while (30 minutes, unless you changed the setting). Changes to the limits wait, and apply as soon as the console reconnects.
- **Short interruptions:** flespi restarts its servers now and then. The console and the panel reconnect by themselves within seconds.
- **Airplane mode:** the console leaves the network and commands don't arrive.
- **PlayGuard open:** parental controls are paused while it is open. Close it when you are done.
- **Limits:** adding or taking away minutes changes the limit of that day of the week. The panel reminds you and offers **Restore**.
- **Several consoles:** use the same token. They all appear in the same panel. In **Advanced › Console name in the panel** you can give each one a name of your own, which you will see on every device.
- **Whoever has the panel's token controls the console.** Give it only to people who should manage it.

## If something goes wrong

| What you see | What to check |
|---|---|
| Wrong or expired token | That it was copied in full and still exists in flespi |
| The broker does not let this token read… | The `boreale/#` rule, with publish **and** subscribe |
| Connected to the broker, but no console is sending data | That PlayGuard reads Online and the prefix (`boreale`) is the same in the panel, on the console and in the token rules |
| The console does not connect | The `homeassistant/status` rule, the port and the Wi-Fi |
| Commands wait for a confirmation | **Orders received** set to **Carry them out at once** |
| The command is refused | **Orders may change the play timer** turned on |

## Using another broker

The panel needs an MQTT broker that also accepts **encrypted WebSocket connections (WSS)** at `/mqtt`. On the sign-in page, open **Advanced** and change the address, port, password and prefix. Tested with flespi only.

## Removing everything

1. In the panel, with the console off: **Advanced › Remove this console**, to delete its data from flespi.
2. Then **Sign out**, which deletes the token from that device.
3. In PlayGuard, turn the link off.
4. In flespi, delete both tokens.
5. If you made a copy of the panel, delete it from your web space or from GitHub.

The limits already set on the console stay.
