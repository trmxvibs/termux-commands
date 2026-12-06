<div align="center">

# Termux Command Encyclopedia

### *The complete Termux + Linux command reference, live browser terminal, and certification platform — A to Z, zero to hero.*

![CI](https://github.com/trmxvibs/termux-commands/actions/workflows/ci.yml/badge.svg?branch=main)
![GitHub stars](https://img.shields.io/github/stars/trmxvibs/termux-commands?style=for-the-badge&color=yellow&logo=github)
![GitHub forks](https://img.shields.io/github/forks/trmxvibs/termux-commands?style=for-the-badge&color=blue&logo=github)
![GitHub issues](https://img.shields.io/github/issues/trmxvibs/termux-commands?style=for-the-badge&color=orange&logo=github)
![License](https://img.shields.io/github/license/trmxvibs/termux-commands?style=for-the-badge&color=green)

![Last Commit](https://img.shields.io/github/last-commit/trmxvibs/termux-commands?style=for-the-badge&color=purple&logo=git)
![Repo Size](https://img.shields.io/github/repo-size/trmxvibs/termux-commands?style=for-the-badge&color=blueviolet)
![Contributors](https://img.shields.io/github/contributors/trmxvibs/termux-commands?style=for-the-badge&color=brightgreen)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-ff69b4?style=for-the-badge&logo=git)

![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Termux-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![Made with](https://img.shields.io/badge/Made%20with-Bash%20%26%20Web-red?style=for-the-badge&logo=gnubash)
![YouTube](https://img.shields.io/badge/YouTube-%40Termux2-red?style=for-the-badge&logo=youtube&logoColor=white)

</div>

---

## Overview

The **Termux Command Encyclopedia** is a complete, structured, A–Z knowledge base and interactive learning platform for **Termux** and **Linux commands** on Android — from absolute beginner to advanced power-user.

This repository brings together:

- **A–Z Command Documentation**: 26 dedicated Markdown files covering 153+ commands.
- **Interactive Web Platform (GitHub Pages)**: Searchable command explorer paired with a live browser terminal.
- **Guided Curriculum & Progress Tracking**: Day 1 to Day 7 Zero-to-Hero lessons and per-module progress tracking.
- **Proctored Certification Exam**: Randomized non-repeating exam with anti-cheat protection and university-grade verifiable diplomas.
- **Networking, Termux-API & Security Guides**: Dedicated references for hardware integration, diagnostics, and authorized security testing.

> Whether you are setting up Termux for the first time or looking up an obscure `awk` flag, this repository has you covered.

---

## Live Website, Terminal & Certification

Access the interactive web application directly on **GitHub Pages**: `https://trmxvibs.github.io/termux-commands/`

### Key Web Platform Features

- **Live Termux Terminal Simulator**: Practice `ls`, `cd`, `pwd`, `mkdir`, `touch`, `cat`, `pkg`, `termux-info`, `termux-battery-status`, `neofetch`, and all **153 A–Z commands** directly in your browser with command history, `Tab` autocomplete, and a mobile-friendly extra-keys bar.
- **Course Progress Tracker**: Sign in locally to save your name, track completed commands across Modules A–Z, and follow the **Day 1 – Day 7 Guided Lessons**.
- **Anti-Cheat Randomized Exam**: Every attempt generates 15 fresh, non-repeating questions with shuffled options, a 10-minute timer, right-click/copy-paste/DevTools blocking, and tab-switch monitoring (auto-submits after 2 tab switches).
  - **Passing Marks**: 33%
  - **Grading Scale**: `A+` (>= 90%), `A` (>= 80%), `B` (>= 65%), `C` (>= 50%), `D` (>= 33%), `Fail` (< 33%).
- **Lokesh Cyber University Official Certificate**: Passing the exam issues a printable diploma from **Lokesh Cyber University** signed by **Lokesh (trmxvibs)** with the learner's name, score, grade, issue date, unique `LCU-YYYY-XXXX` Credential ID, and a shareable `?verify=` verification link.
- **Global Language Translator**: Built-in Google Translate selector so learners worldwide can use the platform in their local language.
- **Installable PWA & Offline Support**: Includes `manifest.json` and `sw.js` so Android users can install the site to their home screen and use it offline.

![Live Terminal Preview](assets/screenshots/terminal-preview.svg)

![Certificate Preview](assets/screenshots/certificate-preview.svg)

---

## Full Repository Structure

```text
termux-commands/
├── .github/                    # Issue templates, CI workflows, contributing guide
├── assets/                     # Web app styles, logic, parsed command data, screenshots
│   ├── screenshots/            # Preview graphics for README
│   ├── app.js                  # Terminal simulator, course tracker, exam & certificate logic
│   ├── commands-data.js        # Auto-generated JSON/JS dataset of all 153 A-Z commands
│   └── style.css               # Responsive dark Termux theme & university certificate styles
├── commands/                   # A.md -> Z.md alphabetical command dictionary
│   ├── A.md  B.md  C.md  D.md  E.md  F.md  G.md  H.md  I.md  J.md
│   ├── K.md  L.md  M.md  N.md  O.md  P.md  Q.md  R.md  S.md  T.md
│   └── U.md  V.md  W.md  X.md  Y.md  Z.md
├── scripts/
│   └── build_data.py           # Parses commands/*.md into assets/commands-data.js
├── index.html                  # GitHub Pages entry point (Explorer, Terminal, Exam, Verify)
├── manifest.json               # PWA manifest for Android home-screen installation
├── sw.js                       # Service worker for offline caching
├── README.md                   # Project documentation
├── CHEATSHEET.md               # Quick command reference (A-Z, condensed)
├── COMMAND_INDEX.md            # Master index of every documented command
├── COMMAND_MASTER_LIST.md      # Extended master list of commands
├── LEARNING_PATH.md            # Stage-by-stage roadmap (Beginner -> Advanced)
├── TERMUX_ZERO_TO_HERO.md      # Full course: install -> scripting -> servers -> security
├── NETWORKING.md               # Networking commands (ping, curl, nmap, ssh, etc.)
├── TERMUX_API.md               # Hardware integration (camera, GPS, SMS, battery)
├── HACKING_TOOLS.md            # Security/pentest tools reference (ethical use only)
├── LINUX_COMMAND_MINDMAP.md    # Conceptual map of command categories
├── CODE_OF_CONDUCT.md          # Community behavior guidelines
├── SECURITY.md                 # Responsible disclosure / security policy
├── ISSUE_TEMPLATE.md           # Template for reporting issues
└── LICENSE                     # MIT License
```

---

## What is Termux?

**Termux** is a powerful **Android terminal emulator and Linux environment** — no root required. It lets you:

- Run native Linux commands directly on Android.
- Install programming languages (Python, Node.js, C, Java, Go, Rust).
- Perform networking and diagnostics.
- Develop, test, and host software directly on your phone.
- Automate tasks with Bash scripts and cron jobs.
- Access Android hardware (camera, GPS, sensors, SMS) via Termux-API.

```bash
pkg install python
```

---

## Repository Navigation

| Section | Description |
|---|---|
| [Command Index](COMMAND_INDEX.md) | Complete alphabetical command list |
| [Command Master List](COMMAND_MASTER_LIST.md) | Extended master reference of all commands |
| [Cheat Sheet](CHEATSHEET.md) | Quick, condensed command reference |
| [Learning Path](LEARNING_PATH.md) | Beginner to Advanced staged roadmap |
| [Zero to Hero Course](TERMUX_ZERO_TO_HERO.md) | Full 22-module course: setup, scripting, servers, theming, security |
| [Networking Commands](NETWORKING.md) | Network diagnostics and connectivity tools |
| [Termux API](TERMUX_API.md) | Android hardware integration commands |
| [Hacking / Security Tools](HACKING_TOOLS.md) | Pentest and security tool references (authorized use only) |
| [Linux Command Mindmap](LINUX_COMMAND_MINDMAP.md) | Visual breakdown of command categories |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community guidelines |
| [Security Policy](SECURITY.md) | Vulnerability reporting policy |
| [Issue Template](ISSUE_TEMPLATE.md) | Standard format for reporting issues |
| [License](LICENSE) | MIT License |

---

## Command Navigation (A–Z)

| Letter | File | Letter | File |
|---|---|---|---|
| A | [A.md](commands/A.md) | N | [N.md](commands/N.md) |
| B | [B.md](commands/B.md) | O | [O.md](commands/O.md) |
| C | [C.md](commands/C.md) | P | [P.md](commands/P.md) |
| D | [D.md](commands/D.md) | Q | [Q.md](commands/Q.md) |
| E | [E.md](commands/E.md) | R | [R.md](commands/R.md) |
| F | [F.md](commands/F.md) | S | [S.md](commands/S.md) |
| G | [G.md](commands/G.md) | T | [T.md](commands/T.md) |
| H | [H.md](commands/H.md) | U | [U.md](commands/U.md) |
| I | [I.md](commands/I.md) | V | [V.md](commands/V.md) |
| J | [J.md](commands/J.md) | W | [W.md](commands/W.md) |
| K | [K.md](commands/K.md) | X | [X.md](commands/X.md) |
| L | [L.md](commands/L.md) | Y | [Y.md](commands/Y.md) |
| M | [M.md](commands/M.md) | Z | [Z.md](commands/Z.md) |

---

## Networking Commands (Highlights)

`NETWORKING.md` covers diagnostics and connectivity tools including:

`arp` · `curl` · `dig` · `ftp` · `nslookup` · `ifconfig` / `ip` · `route` · `lsof -i` · `mtr` · `nc` (netcat) · `nmap` · `ping` · `scp` · `ss` · `ssh` · `tshark` · `traceroute` · `wget`

## Termux-API (Hardware Integration)

`TERMUX_API.md` documents commands to control Android hardware from the terminal:

| Command | What it does |
|---|---|
| `termux-battery-status` | Battery percentage, temperature, and health |
| `termux-camera-photo` | Take a photo |
| `termux-clipboard-get/set` | Read or write clipboard |
| `termux-contact-list` | List all contacts |
| `termux-dialog` | Interactive input dialog |
| `termux-location` | GPS/network location |
| `termux-notification` | Send Android notification |
| `termux-sms-send` / `termux-sms-list` | Send or read SMS |
| `termux-telephony-call` | Make a phone call |
| `termux-toast` | Popup toast message |
| `termux-torch` | Flashlight on/off |
| `termux-vibrate` | Vibrate device |
| `termux-volume` | Control device volume |

## Security & Pentest Tools

`HACKING_TOOLS.md` references common network and security testing tools (`nmap`, `sqlmap`, `tshark`, etc.).

> **Disclaimer:** These references are strictly for authorized security research, learning labs, and your own systems. Using these tools against systems without explicit permission is illegal.

---

## Learning Resources

| Resource | Best for |
|---|---|
| [Learning Path](LEARNING_PATH.md) | Quick staged roadmap — 11 stages, beginner to advanced |
| [Zero to Hero Course](TERMUX_ZERO_TO_HERO.md) | Complete course: setup, file ops, permissions, packages, scripting, Termux-API, Git, servers, VNC, and security |
| [Command Mindmap](LINUX_COMMAND_MINDMAP.md) | Conceptual grouping of commands |
| [Cheat Sheet](CHEATSHEET.md) | Fast lookup while you work |

---

## Installation

Install Termux from **F-Droid** (do not use the outdated Play Store version):

https://f-droid.org/packages/com.termux/

Then run initial setup:

```bash
pkg update && pkg upgrade -y
termux-setup-storage
```

---

## Example Command

### `ls`

**Description:** Lists directory contents.

```bash
ls -lah
```

**Use Case:** Shows hidden files with human-readable sizes.

---

## Contributing

Contributions are welcome. Found a missing command, a typo, or want to add a new tool?

1. Fork the repository.
2. Create a branch: `git checkout -b add-new-command`
3. Make your changes (run `python scripts/build_data.py` if you updated `commands/*.md`).
4. Open a Pull Request.

See full guidelines: [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Issue Template](ISSUE_TEMPLATE.md)

---

## Security

Found a vulnerability or security concern? Please check [`SECURITY.md`](SECURITY.md) for responsible disclosure guidelines.

---

## License

Released under the **MIT License** — free to use, modify, and share. See [`LICENSE`](LICENSE) for details.

---

## Support This Project

If this repository helped you learn Termux, consider:

- Starring this repository on GitHub.
- Forking it and contributing new commands or lessons.
- Sharing the live website with fellow Termux learners.
- Subscribing to [YouTube @Termux2](https://www.youtube.com/@Termux2).

<div align="center">

### Built for the Termux community — one command at a time.

![Visitor Badge](https://img.shields.io/badge/Termux-Learning%20Hub-3DDC84?style=for-the-badge&logo=android)

</div>
