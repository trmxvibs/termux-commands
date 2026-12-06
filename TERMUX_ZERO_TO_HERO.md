# 📱 Termux Zero to Hero — Complete Course

> A complete beginner-to-advanced Termux course — covering installation, scripting, networking, programming languages, customization, and ethical security tools step by step.

---

## 📚 Table of Contents

| # | Module | What You Will Learn |
|---|--------|---------------------|
| 0 | [What is Termux?](#module-0--what-is-termux) | Understanding the basics |
| 1 | [Installation](#module-1--installation) | Installing from the right source |
| 2 | [First-Time Setup](#module-2--first-time-setup) | Storage, update, permissions |
| 3 | [Terminal Basics](#module-3--terminal-basics) | Navigation commands |
| 4 | [File Viewing & Editing](#module-4--file-viewing--editing) | cat, nano, vim |
| 5 | [Permissions & Ownership](#module-5--permissions--ownership) | chmod, chown |
| 6 | [Package Management](#module-6--package-management) | pkg, apt, dpkg |
| 7 | [Environment Variables & Aliases](#module-7--environment-variables--aliases) | export, alias, .bashrc |
| 8 | [Text Processing](#module-8--text-processing) | grep, awk, sed |
| 9 | [Archiving & Compression](#module-9--archiving--compression) | tar, zip, unzip |
| 10 | [Networking](#module-10--networking) | ping, curl, wget, ssh |
| 11 | [System Monitoring](#module-11--system-monitoring) | ps, htop, df |
| 12 | [Shell Scripting & Automation](#module-12--shell-scripting--automation) | Bash scripts, cron jobs |
| 13 | [Termux-API (Hardware)](#module-13--termux-api-hardware) | Camera, GPS, SMS, battery |
| 14 | [Git & GitHub](#module-14--git--github) | Version control |
| 15 | [Programming Languages Setup](#module-15--programming-languages-setup) | Python, Node, C, Java, PHP |
| 16 | [Local Servers](#module-16--local-servers) | HTTP server, Node/Express |
| 17 | [Termux Customization](#module-17--termux-customization) | zsh, themes, fonts, styling |
| 18 | [GUI / Desktop in Termux](#module-18--gui--desktop-in-termux) | XFCE + VNC |
| 19 | [Security & Networking Tools (Ethical Use)](#module-19--security--networking-tools-ethical-use) | nmap, sqlmap overview |
| 20 | [Troubleshooting](#module-20--troubleshooting) | Common errors fix |
| 21 | [Advanced Bash Scripting](#module-21--advanced-bash-scripting) | Functions, arrays, string ops |
| 22 | [Linux Distros Inside Termux](#module-22--linux-distros-inside-termux-proot-distro) | proot-distro (Ubuntu/Kali) |
| 23 | [Advanced Networking](#module-23--advanced-networking) | SSH keys, tunneling, VPN |
| 24 | [Automation with Tasker/Widgets](#module-24--automation-with-termuxtasker--widgets) | Auto-run scripts |
| 25 | [Building & Publishing a CLI Tool](#module-25--building--publishing-your-own-cli-tool) | Python packaging, PyPI |
| 26 | [Service Management](#module-26--service-management-systemd-style-with-termux-services) | termux-services |
| 27 | [Machine Learning Basics](#module-27--machine-learning-basics-on-termux) | scikit-learn on device |
| 28 | [Full Stack Mini Project](#module-28--full-stack-mini-project-lamp-style) | PHP + SQLite server |
| 29 | [Interview/Troubleshooting Practice](#module-29--interview--real-world-troubleshooting-practice) | Real scenarios |
| 30 | [Working with APIs](#module-30--working-with-apis-curl--jq) | curl + jq, JSON parsing |
| 31 | [Real-World Mini Projects](#module-31--real-world-mini-projects) | Telegram bot, weather notifier, scraper, file organizer |
| 32 | [Termux + Docker/Containers](#module-32--termux--docker--containers) | proot-distro, remote Docker via SSH |
| 33 | [Voice & AI Tools](#module-33--voice--ai-tools-on-termux) | Speech-to-text, TTS, local LLM |
| 34 | [Android App Dev from Termux](#module-34--android-app-development-from-termux-build-an-apk) | Buildozer, Gradle, APK signing |
| 35 | [Capstone Project](#module-35--capstone-project) | Putting it all together |
| 36 | [Next Steps](#module-36--next-steps) | Where to go next |
| [Appendix] | [**Appendix — Complete Reference**](#-appendix--complete-reference) | Directory structure, shortcuts, glossary, FAQ, error fixes, package list, backup/restore, aliases, 1-page cheat sheet |

---

## Module 0 — What is Termux?

Termux is an **Android terminal emulator and Linux environment** that runs without root access. With it, you can:

- Run native Linux commands
- Install programming languages (Python, Node.js, C, etc.)
- Use networking and diagnostic tools
- Write automation scripts
- Turn your phone into a portable development machine

**Important note:** Termux is not a full Linux kernel; it provides a Linux-like environment on top of Android (without proot/chroot by default — native packages are installed via `pkg`).

---

## Module 1 — Installation

**The Google Play Store version of Termux is outdated and no longer maintained.** Always use one of these two sources:

### Option A: F-Droid (Recommended)

1. Install the F-Droid app: https://f-droid.org/
2. Search for "Termux" in F-Droid
3. Install it

### Option B: GitHub Releases (Direct APK)

1. Visit https://github.com/termux/termux-app/releases
2. Download the latest `.apk` matching your device architecture (usually `arm64-v8a`)
3. Install the APK (enable "Install from Unknown Sources" when prompted)

### Useful Companion Apps (Optional)

| App | Purpose |
|---|---|
| Termux:API | Hardware access (camera, GPS, SMS) |
| Termux:Styling | Themes & fonts |
| Termux:Widget | Home screen shortcuts |
| Termux:Boot | Run scripts automatically on boot |

All companion apps are available on F-Droid — make sure to install them from the same source as Termux to avoid signature mismatch errors.

---

## Module 2 — First-Time Setup

Run these commands right after opening Termux for the first time:

```bash
pkg update && pkg upgrade -y
termux-setup-storage
```

- `pkg update && pkg upgrade` → updates all installed packages to the latest versions
- `termux-setup-storage` → grants access to phone storage (creates the `~/storage/` directory)

Verify storage access:

```bash
cd ~/storage/downloads
ls
```

Keyboard tips:
- Volume Down + C = Ctrl+C (process cancel)
- Volume Down + L = Pipe `|`
- Long press screen = Extra keys (Tab, Esc, arrows)

---

## Module 3 — Terminal Basics

| Command | Purpose |
|---|---|
| `pwd` | Prints the current working directory |
| `ls` | Lists files and folders (`ls -la` includes hidden files with details) |
| `cd foldername` | Changes directory (`cd ..` moves up one level) |
| `mkdir name` | Creates a new folder |
| `touch file.txt` | Creates an empty file |
| `rm file.txt` | Deletes a file (`rm -r folder` deletes a folder) |
| `cp source dest` | Copies files or directories |
| `mv source dest` | Moves or renames files |
| `clear` | Clears the terminal screen |
| `history` | Displays previously executed commands |

**Practice:**

```bash
mkdir my_scripts
cd my_scripts
touch hello.sh
ls -la
pwd
```

---

## Module 4 — File Viewing & Editing

| Command | Purpose |
|---|---|
| `cat file.txt` | Displays the entire file content |
| `less file.txt` | Page-by-page viewer (press `q` to exit) |
| `head file.txt` | Shows the first 10 lines |
| `tail file.txt` | Shows the last 10 lines (`tail -f` follows live logs) |
| `nano file.txt` | Beginner-friendly editor |
| `vim file.txt` | Advanced editor |

**nano cheatsheet:**
```
Ctrl + O → Save
Ctrl + X → Exit
Ctrl + K → Line cut
Ctrl + U → Line paste
```

**vim cheatsheet (basic):**
```
i        → Insert mode
Esc      → Command mode
:w       → Save
:q       → Quit
:wq      → Save & quit
```

---

## Module 5 — Permissions & Ownership

In Linux, every file and folder has 3 permission types: **Read (r), Write (w), and Execute (x)** — for Owner, Group, and Others.

| Command | Purpose |
|---|---|
| `chmod +x script.sh` | Makes a script executable |
| `chmod 755 file` | Sets numeric permissions |
| `whoami` | Displays the current user |
| `id` | Displays user/group IDs |
| `ls -l` | Shows file permissions (`-rwxr-xr-x`) |

**Example:**
```bash
nano hello.sh
chmod +x hello.sh
./hello.sh
```

---

## Module 6 — Package Management

Termux uses `pkg` (a convenient wrapper around `apt`).

| Command | Purpose |
|---|---|
| `pkg search name` | Search for a package |
| `pkg install name` | Install a package |
| `pkg uninstall name` | Remove a package |
| `pkg list-installed` | List installed packages |
| `pkg upgrade` | Upgrade all packages |
| `apt list --installed` | Detailed list of installed packages |
| `dpkg -i file.deb` | Install a local `.deb` package |

**Example:**
```bash
pkg search python
pkg install python -y
python --version
```

---

## Module 7 — Environment Variables & Aliases

| Command | Purpose |
|---|---|
| `env` | Display all environment variables |
| `export VAR=value` | Set a new environment variable |
| `echo $PATH` | Print the `PATH` variable |
| `alias ll='ls -la'` | Create a command shortcut |

To make aliases and exports permanent, add them to `~/.bashrc`:

```bash
nano ~/.bashrc
```
Add these lines:
```bash
alias update='pkg update && pkg upgrade -y'
export EDITOR=nano
```
Save and reload:
```bash
source ~/.bashrc
```

---

## Module 8 — Text Processing

| Command | Purpose |
|---|---|
| `grep "text" file` | Search for a text pattern |
| `awk '{print $1}' file` | Extract columns from text |
| `sed 's/old/new/g' file` | Find and replace text |
| `sort file` | Sort lines alphabetically |
| `uniq` | Remove adjacent duplicate lines |
| `cut -d',' -f1 file` | Extract columns by delimiter |
| `wc -l file` | Count lines in a file |

**Example:**
```bash
grep "ERROR" server_log.txt
cat file.csv | cut -d',' -f2
```

---

## Module 9 — Archiving & Compression

| Command | Purpose |
|---|---|
| `tar -cvf out.tar folder/` | Create a tar archive |
| `tar -xvf out.tar` | Extract a tar archive |
| `tar -czvf out.tar.gz folder/` | Create a gzip-compressed archive |
| `zip -r out.zip folder/` | Create a zip archive |
| `unzip file.zip` | Extract a zip archive |

**Example:**
```bash
unzip project-master.zip
cd project-master
```

---

## Module 10 — Networking

| Command | Purpose |
|---|---|
| `ping google.com` | Test network connectivity |
| `curl url` | Fetch web/API data |
| `wget url` | Download a file |
| `ip a` / `ifconfig` | Display IP addresses |
| `ssh user@host` | Remote SSH login |
| `scp file user@host:/path` | Secure file transfer |
| `whois domain.com` | Look up domain info |

**Example:**
```bash
pkg install curl wget openssh
curl -I https://example.com
wget https://example.com/file.zip
```

---

## Module 11 — System Monitoring

| Command | Purpose |
|---|---|
| `ps aux` | Running processes |
| `htop` | Interactive process monitor |
| `df -h` | Disk usage |
| `du -sh folder/` | Folder size |
| `top` | Live resource usage |
| `termux-wake-lock` | Prevent the device from sleeping during long tasks |
| `termux-wake-unlock` | Release the wake lock |

**Example:**
```bash
pkg install htop
htop
```

---

## Module 12 — Shell Scripting & Automation

### Basic Bash Script

```bash
#!/bin/bash
echo "Termux Maintenance Start"

termux-wake-lock
pkg update -y
pkg upgrade -y
pkg clean
termux-wake-unlock

echo "System updated successfully!"
```

```bash
chmod +x update_all.sh
./update_all.sh
```

### Variables, Loops & Conditions

```bash
#!/bin/bash
name="Termux"

for i in 1 2 3; do
  echo "Hello $name, count: $i"
done

if [ -f "hello.sh" ]; then
  echo "File exists"
else
  echo "File not found"
fi
```

### Scheduling Tasks (No root needed)

```bash
pkg install termux-services cronie
sv-enable crond
crontab -e
```
Cron line example (runs daily at 8:00 AM):
```
0 8 * * * bash ~/update_all.sh
```

To run scripts automatically at boot, install the **Termux:Boot** app and place your script in `~/.termux/boot/`.

---

## Module 13 — Termux-API (Hardware)

First install the Termux:API app (from F-Droid) and the Termux package:

```bash
pkg install termux-api
```

| Command | Purpose |
|---|---|
| `termux-battery-status` | Battery status in JSON |
| `termux-camera-photo photo.jpg` | Capture a photo |
| `termux-location` | Get GPS location |
| `termux-sms-list` | Read SMS messages |
| `termux-torch on/off` | Toggle the flashlight |
| `termux-clipboard-get/set` | Access system clipboard |
| `termux-vibrate` | Vibrate the device |
| `termux-notification` | Send an Android notification |

**Example:**
```bash
termux-battery-status
termux-torch on
```

---

## Module 14 — Git & GitHub

```bash
pkg install git
git config --global user.name "YourName"
git config --global user.email "you@example.com"
```

| Command | Purpose |
|---|---|
| `git clone url` | Clone a repository |
| `git add .` | Stage all changes |
| `git commit -m "msg"` | Commit staged changes |
| `git push` | Push commits to GitHub |
| `git pull` | Fetch and merge latest changes |
| `git status` | Check working tree status |

**Example:**
```bash
git clone https://github.com/trmxvibs/termux-commands.git
cd termux-commands
nano README.md
git add .
git commit -m "update readme"
git push
```

---

## Module 15 — Programming Languages Setup

| Language | Install Command | Run Command |
|---|---|---|
| Python | `pkg install python` | `python file.py` |
| Node.js | `pkg install nodejs` | `node file.js` |
| C/C++ | `pkg install clang` | `clang file.c -o out && ./out` |
| Java | `pkg install openjdk-17` | `javac File.java && java File` |
| PHP | `pkg install php` | `php -S localhost:8000` |
| Ruby | `pkg install ruby` | `ruby file.rb` |
| Go | `pkg install golang` | `go run file.go` |
| Rust | `pkg install rust` | `cargo run` |

Python virtual environment (recommended practice):
```bash
pkg install python
pip install virtualenv
python -m venv myenv
source myenv/bin/activate
pip install requests
```

---

## Module 16 — Local Servers

**Python quick server:**
```bash
python -m http.server 8080
```
Open in your browser: `http://localhost:8080`

**Node.js Express server:**
```bash
pkg install nodejs
mkdir myapp && cd myapp
npm init -y
npm install express
```
`index.js`:
```javascript
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello from Termux!'));
app.listen(3000, () => console.log('Server running on 3000'));
```
```bash
node index.js
```

---

## Module 17 — Termux Customization

### Zsh + Oh My Zsh

```bash
pkg install zsh git curl
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
chsh -s zsh
```

### Fonts & Colors

Install the Termux:Styling app, then long-press the terminal screen to choose a color scheme and font.

### Custom Prompt / Extra Keys

Edit `~/.termux/termux.properties` to customize the extra-keys row:
```bash
mkdir -p ~/.termux
nano ~/.termux/termux.properties
```
```
extra-keys = [['ESC','/','-','HOME','UP','END','PGUP'],['TAB','CTRL','ALT','LEFT','DOWN','RIGHT','PGDN']]
```
```bash
termux-reload-settings
```

---

## Module 18 — GUI / Desktop in Termux

Running a full Linux desktop (XFCE):

```bash
pkg install x11-repo
pkg install xfce4 tigervnc
vncserver
```

Install a VNC Viewer app on your phone and connect to `localhost:1` (or the assigned port).

To stop the VNC server:
```bash
vncserver -kill :1
```

---

## Module 19 — Security & Networking Tools (Ethical Use)

**Use only on your own network/devices or with explicit written permission for legal security research.** Using these tools against systems without authorization is illegal.

| Tool | Purpose |
|---|---|
| `nmap` | Network scanning — discover active hosts and open ports |
| `tshark` | Network packet analyzer |
| `hydra` | Password auditing (on your own systems) |
| `sqlmap` | SQL injection testing on your own web applications |

**Example (on your own router):**
```bash
pkg install nmap
nmap -sV 192.168.1.1
```

Detailed exploitation guides are outside the scope of this course — this is strictly a tool overview so you know what each category does and when it is legally used.

---

## Module 20 — Troubleshooting

| Problem | Solution |
|---|---|
| `pkg` command not found | Reinstall Termux from F-Droid |
| Storage access denied | Run `termux-setup-storage` again and grant Android storage permission |
| Package installation failing | Run `pkg update && pkg upgrade -y` and retry |
| `Unable to locate package` | Switch repository mirror using `termux-change-repo` |
| Termux crashing | Device may be low on RAM — use `termux-wake-lock` during heavy tasks |
| Python pip install failing | Install `pkg install clang python-dev` first |

---

## Module 21 — Advanced Bash Scripting

**Goal:** Use Bash not just for running commands, but for real scripting and automation.

### Functions

```bash
#!/bin/bash
greet() {
  local name=$1
  echo "Hello, $name!"
}
greet "Termux User"
```

### Arrays

```bash
fruits=("apple" "banana" "mango")
echo "${fruits[0]}"        # apple
echo "${fruits[@]}"        # all elements
echo "${#fruits[@]}"       # array length
```

### String Manipulation

```bash
str="Termux_Course"
echo "${str,,}"            # lowercase
echo "${str^^}"            # UPPERCASE
echo "${str/Course/Guide}" # replace
echo "${str:0:6}"          # substring
```

### Command Substitution & Exit Codes

```bash
today=$(date +%Y-%m-%d)
echo "Today is $today"

ping -c1 google.com > /dev/null 2>&1
if [ $? -eq 0 ]; then
  echo "Internet is working"
else
  echo "No internet"
fi
```

### Reading User Input & Argument Parsing

```bash
#!/bin/bash
read -p "Enter your name: " name
echo "Welcome $name"

# Script arguments: ./script.sh arg1 arg2
echo "First arg: $1"
echo "All args: $@"
echo "Total args: $#"
```

---

## Module 22 — Linux Distros Inside Termux (proot-distro)

If you want a full Ubuntu/Debian/Kali/Alpine environment inside Termux (similar to chroot, without root):

```bash
pkg install proot-distro
proot-distro list
proot-distro install ubuntu
proot-distro login ubuntu
```

Once logged in, you can use `apt`, `sudo`, and full distribution repositories just like a standard Ubuntu machine.

To exit: `exit`
To remove a distro: `proot-distro remove ubuntu`

**Use case:** When a tool only supports Debian/Ubuntu or is unavailable in Termux's `pkg` repository.

---

## Module 23 — Advanced Networking

### SSH Key-Based Login (passwordless)

```bash
pkg install openssh
ssh-keygen -t ed25519
ssh-copy-id user@remote-host
ssh user@remote-host   # will no longer ask for a password
```

### Port Forwarding / SSH Tunneling

```bash
# Forward local port 8080 to port 80 on the remote server
ssh -L 8080:localhost:80 user@remote-host
```

### Reverse Shell Concept (educational, test only on your own systems)

Understanding reverse tunneling is important for networking, but only test it on **your own lab/test servers**.

### Simple VPN Awareness

Termux does not host a VPN server natively, but you can manage WireGuard client configurations using `wireguard-tools`:

```bash
pkg install wireguard-tools
```

---

## Module 24 — Automation with Termux:Tasker & Widgets

- **Termux:Widget** (install from F-Droid) → place scripts in `~/.shortcuts/` to run them with one tap from your home screen
- **Termux:Tasker** → integrate with Tasker to trigger scripts on events (e.g., when charging starts)
- **Termux:Boot** → auto-run scripts when the device boots

```bash
mkdir -p ~/.shortcuts
nano ~/.shortcuts/backup.sh
chmod +x ~/.shortcuts/backup.sh
```

---

## Module 25 — Building & Publishing Your Own CLI Tool

**Goal:** Build a small Python CLI tool and publish it to PyPI.

```bash
pkg install python
pip install build twine
mkdir mytool && cd mytool
```

Basic structure:
```
mytool/
├── mytool/
│   └── __init__.py
├── pyproject.toml
└── README.md
```

Build & test locally:
```bash
python -m build
pip install dist/mytool-0.1.0-py3-none-any.whl
mytool --help
```

Publish (requires a pypi.org account):
```bash
twine upload dist/*
```

---

## Module 26 — Service Management (systemd-style with termux-services)

Termux does not include traditional `systemd`, but `termux-services` provides similar functionality:

```bash
pkg install termux-services
sv-enable sshd
sv up sshd
sv down sshd
sv status sshd
```

This lets you manage background services (SSH server, cron, custom daemons) just like on a standard Linux server.

---

## Module 27 — Machine Learning Basics on Termux

```bash
pkg install python
pip install numpy pandas scikit-learn
```

Small example:
```python
from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 6, 8])

model = LinearRegression().fit(X, y)
print(model.predict([[5]]))   # Output: ~10
```

Heavy frameworks like TensorFlow Lite are limited by phone RAM/CPU — suitable for small models and experiments, not large-scale production training.

---

## Module 28 — Full Stack Mini Project (LAMP-style)

Run a complete backend stack in Termux:

```bash
pkg install php sqlite mariadb
mkdir mywebapp && cd mywebapp
echo "<?php echo 'Hello from Termux Server'; ?>" > index.php
php -S 0.0.0.0:8080
```

Open in your phone's browser: `http://localhost:8080`

With a database:
```bash
sqlite3 data.db "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);"
sqlite3 data.db "INSERT INTO users (name) VALUES ('Test User');"
sqlite3 data.db "SELECT * FROM users;"
```

---

## Module 29 — Interview / Real-World Troubleshooting Practice

Practice solving these scenarios yourself (commonly asked in developer and sysadmin interviews):

| Scenario | Expected Command / Concept |
|---|---|
| Disk is full; find which folder is largest | `du -sh */ \| sort -rh` |
| A process is using port 8080; stop it | `lsof -i :8080` then `kill -9 PID` |
| Count occurrences of a specific word in a file | `grep -c "word" file.txt` |
| Compare differences between two files | `diff file1 file2` |
| Find and terminate a background process | `ps aux \| grep name` then `kill PID` |
| Run a script every 5 minutes | Cron: `*/5 * * * * bash script.sh` |

---

## Module 30 — Working with APIs (curl + jq)

Real-world scripts often fetch and process data from APIs. Here is how:

```bash
pkg install curl jq
```

**Example: Fetch weather data from an API**
```bash
curl -s "https://wttr.in/London?format=3"
```

**Example: Parse a JSON response**
```bash
curl -s "https://api.github.com/users/torvalds" | jq '.name, .public_repos, .followers'
```

`jq` cheatsheet:
| Syntax | Purpose |
|---|---|
| `jq '.'` | Pretty-print entire JSON |
| `jq '.key'` | Extract a single field |
| `jq '.[0]'` | First element of an array |
| `jq '.[] .name'` | Extract a field from each object |

---

## Module 31 — Real-World Mini Projects

Combine what you have learned to build practical mini-tools:

### Project 1: Telegram Notification Bot (Minimal Code)

```bash
pkg install curl
BOT_TOKEN="your_bot_token"
CHAT_ID="your_chat_id"

curl -s -X POST "https://api.telegram.org/bot$BOT_TOKEN/sendMessage" \
  -d chat_id="$CHAT_ID" \
  -d text="Message from Termux!"
```
(Get your bot token from `@BotFather` and your chat ID from `@userinfobot`)

### Project 2: Daily Weather Notifier (cron + termux-api)

```bash
#!/bin/bash
weather=$(curl -s "https://wttr.in/London?format=3")
termux-notification --title "Today's Weather" --content "$weather"
```
Schedule it in cron to run daily at 7:00 AM:
```
0 7 * * * bash ~/weather_notify.sh
```

### Project 3: Simple Web Scraper (Python)

```bash
pkg install python
pip install requests beautifulsoup4
```
```python
import requests
from bs4 import BeautifulSoup

r = requests.get("https://news.ycombinator.com")
soup = BeautifulSoup(r.text, "html.parser")
titles = soup.select(".titleline a")

for t in titles[:10]:
    print(t.text)
```

### Project 4: File Organizer Script

```bash
#!/bin/bash
cd ~/storage/downloads
mkdir -p Images PDFs Others

for f in *; do
  case "$f" in
    *.jpg|*.png|*.jpeg) mv "$f" Images/ ;;
    *.pdf) mv "$f" PDFs/ ;;
    *) [ -f "$f" ] && mv "$f" Others/ ;;
  esac
done
echo "Downloads organized!"
```

---

## Module 32 — Termux + Docker / Containers

**Fact:** Stock (non-rooted) Android **cannot run a native Docker daemon** — Docker requires Linux kernel `cgroups` and `namespaces`, which Android does not expose without root. However, there are 3 practical ways to get container-like isolation:

### Option A: proot-distro (covered in Module 22) — Easiest
```bash
pkg install proot-distro
proot-distro install ubuntu
proot-distro login ubuntu
```
Provides an isolated container-like filesystem (via proot without namespaces) — sufficient for development and testing.

### Option B: Remote Docker via SSH (For Real Docker)
Run Docker on your PC/VPS and control it from Termux:
```bash
pkg install openssh
ssh user@your-server
# Run docker commands on the remote server
docker ps
docker run -it ubuntu bash
```
Or use Docker contexts to control the remote daemon from Termux:
```bash
docker context create remote --docker "host=ssh://user@your-server"
docker context use remote
docker ps
```

### Option C: Rooted Device (Advanced, Risky)
Only on a rooted phone with custom kernel support can native Docker/Podman run — this is outside the course scope due to rooting risks.

**Practical recommendation:** Use Option A (`proot-distro`) for learning/dev, and Option B (remote server) for production containers.

---

## Module 33 — Voice & AI Tools on Termux

### Speech-to-Text & Text-to-Speech (Termux:API)

```bash
pkg install termux-api
```

```bash
# Speak and convert voice to text
termux-speech-to-text

# Speak text aloud
termux-tts-speak "Hello, I am Termux"
```

### Simple Voice-Command Script

```bash
#!/bin/bash
text=$(termux-speech-to-text)
echo "You said: $text"

if [[ "$text" == *"time"* ]]; then
  termux-tts-speak "The current time is $(date +%H:%M)"
elif [[ "$text" == *"battery"* ]]; then
  level=$(termux-battery-status | jq '.percentage')
  termux-tts-speak "Battery is at $level percent"
else
  termux-tts-speak "Sorry, I did not understand"
fi
```

### Running a Local LLM (Offline AI, Small Models)

Large AI models are difficult to run on phones, but lightweight engines like `llama.cpp` can run small **quantized (GGUF)** models:

```bash
pkg install git cmake clang
git clone https://github.com/ggerganov/llama.cpp
cd llama.cpp
cmake -B build
cmake --build build --config Release
```
Then download a small GGUF model (such as 1B–3B parameters) and run:
```bash
./build/bin/llama-cli -m model.gguf -p "Explain Termux briefly"
```
RAM and storage are limited — only **small (1B–3B) quantized models** run reliably on phones; larger models (7B+) may be slow or crash on low-RAM devices.

### Using Cloud AI APIs (When Online)

```bash
pkg install python
pip install requests
```
```python
import requests
response = requests.post(
    "https://api.anthropic.com/v1/messages",
    headers={"x-api-key": "YOUR_KEY", "anthropic-version": "2023-06-01"},
    json={"model": "claude-sonnet-4-6", "max_tokens": 200,
          "messages": [{"role": "user", "content": "Hello from Termux!"}]}
)
print(response.json())
```

---

## Module 34 — Android App Development from Termux (Build an APK)

**Setting realistic expectations:** Termux does not replace full **Android Studio** due to RAM and storage limits, but building **small/simple APKs** from the command line is possible.

### Method A: Python Apps -> APK via Buildozer (Inside proot-distro, Recommended)

```bash
proot-distro install ubuntu
proot-distro login ubuntu
apt update && apt install -y python3-pip git zip openjdk-17-jdk
pip install buildozer cython
```
Inside a Kivy Python app folder:
```bash
buildozer init
buildozer -v android debug
```
The output APK will be in `bin/`. This process takes **significant storage (5–10GB+) and time** — a device with 6GB+ RAM is recommended.

### Method B: Native Tools Directly in Termux (Small/Manual APKs)

```bash
pkg install aapt apksigner dx ecj openjdk-17
```
These tools are used to manually package and sign `.apk` files — an advanced/educational route; Method A is better for real projects.

### Method C: Building a Gradle-Based Android Project

If you already have an Android project (Java/Kotlin, Gradle):
```bash
pkg install openjdk-17
proot-distro login ubuntu   # for better Android SDK compatibility
cd my-android-project
./gradlew assembleDebug
```
Output: `app/build/outputs/apk/debug/app-debug.apk`

**Reality check:** Building large Android apps on a phone is slow and resource-heavy. Great for small personal projects and learning; for professional development, a laptop/PC is best.

---

## Module 35 — Capstone Project

**Project: Auto-Backup Script**

Create a script that:
1. Zips files in `~/storage/downloads`
2. Moves the zip file into a backup folder
3. Sends a Termux notification when complete

```bash
#!/bin/bash
DATE=$(date +%Y-%m-%d)
mkdir -p ~/backups
zip -r ~/backups/backup_$DATE.zip ~/storage/downloads
termux-notification --title "Backup Complete" --content "Backup saved: backup_$DATE.zip"
```

Automate it daily via `cron` — see Module 12.

---

## Module 36 — Next Steps

- Read full command manuals with `man command` or `command --help`
- Practice 3–5 new commands every day
- Create your own GitHub repository and push your scripts
- Termux community: Reddit `r/termux`, official Termux Wiki (https://wiki.termux.com)
- Use this repository's A–Z command list (`commands/A.md` through `Z.md`) as your reference

---

# APPENDIX — Complete Reference

> This section is designed so that after completing the course, you have every essential reference in one place.

## Appendix Table of Contents

- [A1. Termux Directory Structure Explained](#a1-termux-directory-structure-explained)
- [A2. Complete Keyboard & Editor Shortcuts](#a2-complete-keyboard--editor-shortcuts)
- [A3. Glossary — Key Terms](#a3-glossary--key-terms)
- [A4. Frequently Asked Questions (FAQ)](#a4-frequently-asked-questions-faq)
- [A5. Common Error Messages & Fixes](#a5-common-error-messages--fixes)
- [A6. Essential Package List (by Category)](#a6-essential-package-list-by-category)
- [A7. Backup, Restore & Uninstall Termux](#a7-backup-restore--uninstall-termux)
- [A8. Useful Aliases & One-Liner Commands](#a8-useful-aliases--one-liner-commands)
- [A9. Termux vs Other Options (Comparison)](#a9-termux-vs-other-options-comparison)
- [A10. One-Page Master Cheat Sheet](#a10-one-page-master-cheat-sheet)

---

## A1. Termux Directory Structure Explained

Termux keeps its entire Linux-like environment inside a sandboxed folder — it does not touch actual Android system files.

| Path | Description |
|---|---|
| `$PREFIX` (`=/data/data/com.termux/files/usr`) | Termux system root — holds all installed packages, binaries, and libraries |
| `$HOME` (`=/data/data/com.termux/files/home`) | Your personal home folder — store your scripts and projects here |
| `$PREFIX/bin` | All installed commands/binaries (such as `python`, `git`) |
| `$PREFIX/etc` | Configuration files |
| `$PREFIX/lib` | Shared libraries |
| `~/storage/` | Created after `termux-setup-storage` — linked to actual phone storage (Downloads, DCIM, etc.) |
| `~/.termux/` | Termux settings — `termux.properties`, `font.ttf`, `colors.properties`, `boot/` scripts |
| `~/.bashrc` / `~/.zshrc` | Shell startup files — place aliases and exports here |
| `/sdcard/` | Not directly accessible without permissions — use `~/storage/` instead |

**Important:** Uninstalling or clearing Termux data deletes both `$HOME` and `$PREFIX` — always copy important files to `~/storage/downloads` (actual phone storage).

```bash
echo $PREFIX
echo $HOME
```

---

## A2. Complete Keyboard & Editor Shortcuts

### Termux Terminal Gestures & Keys

| Action | Shortcut |
|---|---|
| Cancel running command | `Ctrl + C` (or Volume Down + C) |
| Clear screen | `Ctrl + L` |
| Search command history | `Ctrl + R` then type |
| Move to line start / end | `Ctrl + A` / `Ctrl + E` |
| Delete word backward | `Ctrl + W` |
| Suspend process (background) | `Ctrl + Z` (resume: `fg`) |
| Autocomplete file/command | `Tab` |
| Extra keys row (Esc, Tab, arrows) | Long-press terminal screen |
| Zoom terminal text | Pinch gesture |
| New session | Swipe from left edge → "+" |
| Switch sessions | Swipe from left edge |

### `nano` Full Shortcuts

| Key | Action |
|---|---|
| `Ctrl+O` | Save (Write Out) |
| `Ctrl+X` | Exit |
| `Ctrl+K` | Cut line |
| `Ctrl+U` | Paste (Uncut) |
| `Ctrl+W` | Search |
| `Ctrl+\` | Search & Replace |
| `Ctrl+G` | Help menu |
| `Ctrl+C` | Show cursor position |
| `Alt+U` | Undo |
| `Alt+E` | Redo |

### `vim` Full Shortcuts

| Key | Action |
|---|---|
| `i` | Insert mode |
| `Esc` | Normal/command mode |
| `dd` | Delete (cut) current line |
| `yy` | Copy (yank) line |
| `p` | Paste |
| `u` | Undo |
| `Ctrl+r` | Redo |
| `/text` + Enter | Search "text" |
| `n` / `N` | Next / previous search result |
| `:%s/old/new/g` | Replace all occurrences in file |
| `gg` / `G` | Go to top / bottom of file |
| `:w` | Save |
| `:q` | Quit |
| `:wq` or `ZZ` | Save & quit |
| `:q!` | Quit without saving |

### Customizing Extra Keys Row

In `~/.termux/termux.properties`:

```
extra-keys = [ \
  ['ESC','/','-','HOME','UP','END','PGUP'], \
  ['TAB','CTRL','ALT','LEFT','DOWN','RIGHT','PGDN'] \
]
```
To apply changes: `termux-reload-settings`

---

## A3. Glossary — Key Terms

| Term | Meaning |
|---|---|
| **Shell** | The program that reads and executes your commands (Termux default: `bash`) |
| **Package** | Software/tool installed via `pkg install` |
| **Repository (repo)** | Server from which packages are downloaded |
| **Binary** | An executable program file |
| **Root** | Android's full-access admin mode — Termux does not require root |
| **Root directory `/`** | Top-level directory of the Linux filesystem |
| **PATH** | List of directories where the shell searches for commands |
| **Environment variable** | A named value accessible system-wide (e.g., `$HOME`) |
| **Daemon/Service** | A program running in the background (e.g., SSH server) |
| **Repository clone** | Copying a code repository from GitHub to your device |
| **Commit** | A saved snapshot of changes in Git |
| **Shell script** | A `.sh` file containing sequential commands to run together |
| **Chroot / proot** | Running an isolated Linux environment inside another (`proot` works without root) |
| **API** | A standard way for two programs to exchange data |
| **Port** | A network communication endpoint number (e.g., 8080, 22, 443) |
| **Localhost** | Your own device (`127.0.0.1`) |

---

## A4. Frequently Asked Questions (FAQ)

**Q: Should I install Termux from Play Store or F-Droid?**
A: Always use **F-Droid** or GitHub Releases. The Play Store version stopped receiving updates in 2021 and many packages fail on it.

**Q: Does Termux require root access?**
A: No. Termux runs fully without root. Root is only needed for optional system-level tasks.

**Q: Why do background scripts stop when I close Termux?**
A: Without `termux-wake-lock`, Android battery optimization may kill background processes. Run `termux-wake-lock` for long tasks and exclude Termux from battery optimization in Android settings.

**Q: What is the difference between `pkg` and `apt`?**
A: `pkg` is a wrapper around `apt` that adds Termux-friendly defaults (such as automatic mirror selection).

**Q: Can I run Play Store apps inside Termux?**
A: No, Termux is a Linux command-line environment, not an Android APK runner.

**Q: Why is storage access not working?**
A: Run `termux-setup-storage` and tap "Allow" on the Android permission prompt. If no prompt appears, enable Storage permission manually in App Info → Permissions.

**Q: I installed `python`, why does `pip` say "command not found"?**
A: On recent Termux versions, `pip` is bundled with `python`. Re-run `pkg install python` or run `python -m ensurepip`.

**Q: Can I automate WhatsApp/Instagram from Termux?**
A: Limited automation (such as reading notifications via Termux:API) is possible, but full app automation is unreliable due to Android security restrictions and may violate app Terms of Service.

**Q: How do I use multiple Termux sessions?**
A: Swipe from the left edge and tap `+` to open a new session. Swipe again to switch between sessions.

**Q: How do I back up Termux data to a new phone?**
A: See **A7. Backup, Restore & Uninstall** below.

---

## A5. Common Error Messages & Fixes

| Error Message | Cause | Fix |
|---|---|---|
| `E: Unable to locate package X` | Outdated package list or bad mirror | Run `pkg update` and retry, or run `termux-change-repo` |
| `Permission denied` | File is not executable or wrong ownership | `chmod +x file.sh` |
| `bash: command not found` | Package not installed or not in PATH | `pkg install <package>` |
| `No space left on device` | Storage is full | Run `pkg clean` and check large folders with `du -sh */` |
| `Failed to connect... Connection refused` | Server not running or wrong port | Confirm the server is running and the port is correct |
| `SyntaxError: invalid syntax` (Python) | Typo or indentation error in code | Check the line number reported in the error |
| `fatal: not a git repository` | `git init` or `git clone` was not run in that folder | Run `git init` or `cd` into the repository folder |
| `Unable to locate a Java Runtime` | Java is not installed | `pkg install openjdk-17` |
| `env: 'python': No such file or directory` | Incorrect shebang line in script | Use `#!/data/data/com.termux/files/usr/bin/bash` or run with `bash script.sh` |
| `Read-only file system` | Attempting to write to a system folder | Work inside `$HOME` only; do not edit system files |
| `Could not resolve host` | Internet or DNS issue | Check `ping 8.8.8.8`; if that works, test DNS with `ping google.com` |
| `zip: not found` | zip package missing | `pkg install zip unzip` |

---

## A6. Essential Package List (by Category)

### 🛠️ Core Development
```bash
pkg install git clang make cmake python nodejs openjdk-17 golang rust ruby php
```

### 📝 Editors
```bash
pkg install nano vim neovim micro
```

### 🌐 Networking & Downloading
```bash
pkg install curl wget openssh nmap net-tools whois rsync
```

### 📦 Compression / Archives
```bash
pkg install zip unzip tar p7zip
```

### 🎨 Media & Utilities
```bash
pkg install ffmpeg imagemagick termux-api figlet cmatrix
```

### 📊 Data / Databases
```bash
pkg install sqlite mariadb jq
```

### 🖥️ Terminal Enhancements
```bash
pkg install zsh tmux htop tree ncdu neofetch
```

> Run the commands above together to set up a nearly complete development environment.

---

## A7. Backup, Restore & Uninstall Termux

### Backup (For Migrating to a New Phone or Safety)

```bash
pkg install tar
cd /data/data/com.termux/files
tar -cvzf ~/storage/downloads/termux-backup.tar.gz home usr
```
The backup is saved to your `Downloads` folder — from there you can copy it to cloud storage or a PC.

### Restore (On a Fresh Termux Install)

```bash
cd /data/data/com.termux/files
tar -xvzf ~/storage/downloads/termux-backup.tar.gz -C /data/data/com.termux/files
```

### Clean Uninstall

1. Open Android **Settings → Apps → Termux → Uninstall**
2. If you installed companion apps (Termux:API, Termux:Styling, etc.), uninstall them separately
3. Keep your backup in `~/storage/downloads/` if you need it later

### Resetting Termux (Without Uninstalling)

```bash
# Clear everything for a fresh start (warning: deletes all files in $HOME)
rm -rf $HOME/*
```

---

## A8. Useful Aliases & One-Liner Commands

Ready-made aliases to add to `~/.bashrc`:

```bash
alias update='pkg update && pkg upgrade -y'
alias ll='ls -la'
alias cls='clear'
alias ..='cd ..'
alias ...='cd ../..'
alias myip='curl -s ifconfig.me'
alias serve='python -m http.server 8080'
alias gs='git status'
alias ga='git add .'
alias gc='git commit -m'
alias gp='git push'
alias diskusage='du -sh */ | sort -rh'
alias ports='netstat -tulnp'
alias weather='curl wttr.in'
```

To activate:
```bash
source ~/.bashrc
```

**Handy one-liners:**

```bash
# Check your public IP
curl ifconfig.me

# Display system info cleanly
pkg install neofetch && neofetch

# Check folder size
du -sh foldername/

# Find the 10 largest files in the current folder
find . -type f -exec du -h {} + | sort -rh | head -10

# Live weather in terminal
curl wttr.in
```

---

## A9. Termux vs Other Options (Comparison)

| Feature | Termux | UserLAnd | Termux:X11 | Cloud Shell (SSH to VPS) |
|---|---|---|---|---|
| Root required? | No | No | No | No (remote) |
| Native performance | Fast | Slower (extra layer) | Fast | Depends on VPS |
| Full GUI Desktop | Via VNC | Built-in | Native X11 | No (SSH-only usually) |
| Offline use | Yes | Yes | Yes | No (requires internet) |
| Setup difficulty | Easy | Easy | Medium | Medium (requires VPS) |
| Best for | Learning, scripting, dev | Full distro experience | GUI apps + dev | Production hosting |

---

## A10. One-Page Master Cheat Sheet

```
NAVIGATION        pwd | ls -la | cd dir | cd .. | mkdir dir | rm -r dir
FILES             cat f | nano f | cp a b | mv a b | rm f | touch f
PERMISSIONS       chmod +x f | chmod 755 f | chown user f
PACKAGES          pkg update && pkg upgrade -y | pkg install x | pkg uninstall x
SEARCH/TEXT       grep "x" f | sed 's/a/b/g' f | awk '{print $1}' f | sort | uniq
ARCHIVE           tar -czvf out.tar.gz dir/ | tar -xvf out.tar | zip -r out.zip dir/
NETWORK           ping host | curl url | wget url | ssh user@host | scp f user@host:/path
MONITOR           ps aux | htop | df -h | du -sh dir/ | top
GIT               git clone url | git add . | git commit -m "msg" | git push | git pull
PYTHON            pkg install python | python file.py | pip install pkg
NODE              pkg install nodejs | node file.js | npm install pkg
TERMUX-API        termux-battery-status | termux-camera-photo f.jpg | termux-location
STORAGE           termux-setup-storage | cd ~/storage/downloads
WAKE LOCK         termux-wake-lock | termux-wake-unlock
BACKUP            tar -cvzf backup.tar.gz $HOME $PREFIX
```

---

### Contribution

You can also explore the staged roadmap in [`LEARNING_PATH.md`](LEARNING_PATH.md) or practice interactively on the [GitHub Pages Web App](https://trmxvibs.github.io/termux-commands/).
