window.TERMUX_COMMANDS = [
  {
    "name": "alias",
    "subtitle": "",
    "letter": "A",
    "description": "Creates a custom shortcut or nickname for a longer, more complex command string. > Note: Aliases created in the terminal are temporary. > To make them permanent in Termux, add them to your ~/.bashrc file.",
    "useCase": "Saving time and reducing typos when executing repetitive or long commands on a mobile keyboard.",
    "example": "alias update=\"pkg update && pkg upgrade -y\"",
    "output": "alias"
  },
  {
    "name": "am",
    "subtitle": "Android Activity Manager",
    "letter": "A",
    "description": "A command-line tool specific to Android environments. In Termux, it interacts with the Android Activity Manager to start apps, broadcast intents, or open URLs directly from the terminal.",
    "useCase": "Launching Android applications or opening web links without leaving the Termux terminal.",
    "example": "am start -a android.intent.action.VIEW -d \"https://google.com\"",
    "output": "Starting: Intent { act=android.intent.action.VIEW dat=https://google.com }"
  },
  {
    "name": "apropos",
    "subtitle": "",
    "letter": "A",
    "description": "Searches through manual (man) page names and descriptions for a specific keyword. > Note: You may need to install the man package first. ``bash pkg install man ``",
    "useCase": "Finding a command when you know what it does but have forgotten its exact name.",
    "example": "pkg install man",
    "output": "apropos \"make directories\""
  },
  {
    "name": "apt",
    "subtitle": "",
    "letter": "A",
    "description": "Advanced Package Tool used to install, update, and remove software. > Note: Termux officially recommends using the pkg wrapper instead of apt.",
    "useCase": "Installing new command-line tools or keeping the Termux environment up-to-date. > Important: Do not use sudo in Termux because it runs in a single-user environment.",
    "example": "apt install python",
    "output": "Reading package lists... Done\nBuilding dependency tree... Done\nThe following NEW packages will be installed:\n  python\n0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded."
  },
  {
    "name": "arch",
    "subtitle": "",
    "letter": "A",
    "description": "Prints the device's hardware architecture. In Termux, this usually returns an ARM-based architecture, which is important when downloading compiled binaries.",
    "useCase": "Checking whether your Android device is 32-bit or 64-bit before downloading tools or binaries.",
    "example": "arch",
    "output": "aarch64"
  },
  {
    "name": "awk",
    "subtitle": "",
    "letter": "A",
    "description": "A powerful text processing tool used to scan files or command outputs line-by-line and split them into columns (fields).",
    "useCase": "Filtering command outputs or extracting specific data without needing a full scripting language like Python.",
    "example": "echo \"Termux is awesome\" | awk '{print $1, $3}'",
    "output": "Termux awesome"
  },
  {
    "name": "base64",
    "subtitle": "",
    "letter": "B",
    "description": "Encodes and decodes data or text using Base64 encoding.",
    "useCase": "Safely encoding text or binary data within shell scripts, or decoding hidden strings.",
    "example": "echo \"Termux\" | base64",
    "output": "VGVybXV4Cg=="
  },
  {
    "name": "bash",
    "subtitle": "",
    "letter": "B",
    "description": "The Bourne Again Shell. It is the default command-line shell used in Termux. It interprets and executes user commands and shell scripts.",
    "useCase": "Executing .sh script files or starting a new shell session. It is useful for running a script that doesn't have execute permissions yet.",
    "example": "# Assuming you have a script named myscript.sh\nbash myscript.sh",
    "output": "Hello, Welcome to Termux Scripting!"
  },
  {
    "name": "bc",
    "subtitle": "",
    "letter": "B",
    "description": "An arbitrary precision calculator language used for advanced mathematical calculations in the terminal. > Note: You may need to install it first. ``bash pkg install bc ``",
    "useCase": "Performing quick calculations, especially floating-point (decimal) math, which bash cannot handle natively.",
    "example": "pkg install bc",
    "output": "# Calculate 10 divided by 3 with decimal points\necho \"10 / 3\" | bc -l"
  },
  {
    "name": "bg",
    "subtitle": "",
    "letter": "B",
    "description": "Resumes a suspended (paused) job and runs it in the background. In Termux, you can pause a running task by pressing Ctrl + Z.",
    "useCase": "Freeing up your terminal while a long-running process continues running in the background.",
    "example": "bg %1",
    "output": "[1]+ ./long_running_script.sh &"
  },
  {
    "name": "bind",
    "subtitle": "",
    "letter": "B",
    "description": "Displays or modifies keyboard layouts and keybindings for the bash readline interface.",
    "useCase": "Customizing terminal shortcuts or checking what a specific keyboard combination does.",
    "example": "# Search for the keybind that clears the screen\nbind -P | grep \"clear-screen\"",
    "output": "clear-screen can be found on \"\\C-l\"."
  },
  {
    "name": "bzip2",
    "subtitle": "",
    "letter": "B",
    "description": "A high-quality file compression tool that compresses files and replaces them with a .bz2 version.",
    "useCase": "Compressing large text files, logs, or scripts to save storage space on your Android device.",
    "example": "# Compress file.txt and show verbose output\nbzip2 -v file.txt",
    "output": "file.txt:  2.13:1,  3.76 bits/byte, 53.03% saved, 1204 in, 566 out."
  },
  {
    "name": "cat",
    "subtitle": "",
    "letter": "C",
    "description": "Short for \"concatenate\". It reads data from files and outputs their contents directly to the terminal screen.",
    "useCase": "Quickly reading the contents of a small text file, configuration file, or script without opening a full text editor like nano or vim.",
    "example": "cat ~/.bash_history",
    "output": "pkg update\npkg install python\nls -la\ncd"
  },
  {
    "name": "cd",
    "subtitle": "",
    "letter": "C",
    "description": "Stands for \"change directory\". It is used to navigate between different folders within the Termux file system.",
    "useCase": "Moving from your home directory to another location, such as accessing your Android phone's internal storage (after running termux-setup-storage).",
    "example": "# Move to the Android downloads folder\ncd ~/storage/downloads",
    "output": "(No text output if successful, but the terminal prompt changes to the new directory.)"
  },
  {
    "name": "chmod",
    "subtitle": "",
    "letter": "C",
    "description": "Stands for \"change mode\". It modifies the read, write, and execute permissions of a file or directory.",
    "useCase": "Making a newly written bash or python script executable so it can be run directly from the terminal.",
    "example": "# Give execute permission to a script\nchmod +x myscript.sh",
    "output": "(Returns silently to the prompt if successful.)"
  },
  {
    "name": "chown",
    "subtitle": "",
    "letter": "C",
    "description": "Stands for \"change owner\". It changes the user and/or group ownership of a file or directory. > Note: In Termux's single-user environment, this command is rarely needed unless fixing ownership issues.",
    "useCase": "Correcting file ownership when files transferred from Android storage refuse to open or execute.",
    "example": "chown root:root myfile.txt",
    "output": "(Returns silently if successful. Root ownership works only if the device is rooted and you are using tsu.)"
  },
  {
    "name": "clear",
    "subtitle": "",
    "letter": "C",
    "description": "Clears the terminal screen of all previous commands and outputs.",
    "useCase": "Cleaning the terminal workspace when the screen becomes cluttered with long command outputs.",
    "example": "clear",
    "output": "(The screen is cleared, leaving only the terminal prompt.)"
  },
  {
    "name": "cp",
    "subtitle": "",
    "letter": "C",
    "description": "Stands for \"copy\". It copies files or entire directories from a source location to a destination location.",
    "useCase": "Creating backups of configuration files or duplicating scripts.",
    "example": "# Copy a file and name the copy 'backup.txt'\ncp config.txt backup.txt",
    "output": "(Returns silently to the prompt if successful.)"
  },
  {
    "name": "curl",
    "subtitle": "",
    "letter": "C",
    "description": "Short for \"Client URL\". It is a powerful command-line tool used to transfer data to or from a server using protocols such as HTTP, HTTPS, FTP, and more.",
    "useCase": "Downloading scripts directly from GitHub, making API requests, or testing website connectivity.",
    "example": "# Download a file and save it with its original name\ncurl -O https://raw.githubusercontent.com/termux/termux-packages/master/README.md",
    "output": "% Total    % Received % Xferd  Average Speed   Time    Time     Time  Current\nDload  Upload   Total   Spent    Left  Speed\n100  4523  100  4523    0     0  12500      0 --:--:-- --:--:-- --:--:-- 12500"
  },
  {
    "name": "date",
    "subtitle": "",
    "letter": "D",
    "description": "Displays or sets the current system date and time.",
    "useCase": "Checking the current time or adding timestamps to bash scripts and log files.",
    "example": "date",
    "output": "Tue Mar 10 21:03:05 IST 2026"
  },
  {
    "name": "df",
    "subtitle": "",
    "letter": "D",
    "description": "Stands for \"disk free\". It reports the amount of available and used disk space on your device's file systems.",
    "useCase": "Checking how much internal storage is available before downloading large packages or cloning large repositories. > Tip: Use the -h flag for human-readable format (MB / GB).",
    "example": "df -h",
    "output": "Filesystem       Size  Used Avail Use% Mounted on\n/dev/block/sda   110G   85G   25G  78% /data"
  },
  {
    "name": "diff",
    "subtitle": "",
    "letter": "D",
    "description": "Compares two files line by line and shows the differences between them.",
    "useCase": "Checking what changes were made between two versions of a script.",
    "example": "# Compare two scripts\ndiff old_script.sh new_script.sh",
    "output": "2c2\n< echo \"Hello World\"\n---\n> echo \"Hello Termux\""
  },
  {
    "name": "dir",
    "subtitle": "",
    "letter": "D",
    "description": "Lists the contents of a directory. It behaves similarly to the ls command.",
    "useCase": "Quickly viewing files and folders in the current directory.",
    "example": "dir",
    "output": "backup.txt  downloads  myscript.sh  storage"
  },
  {
    "name": "dos2unix",
    "subtitle": "",
    "letter": "D",
    "description": "Converts text files from Windows line endings (\\r\\n) to Unix/Linux format (\\n). > Note: Install it first if not available. ``bash pkg install dos2unix ``",
    "useCase": "Fixing script errors when a script written on Windows is executed in Termux.",
    "example": "pkg install dos2unix",
    "output": "dos2unix script_from_windows.sh"
  },
  {
    "name": "dpkg",
    "subtitle": "",
    "letter": "D",
    "description": "The Debian package manager used to install .deb packages manually. While apt or pkg downloads packages from repositories, dpkg installs packages that are already downloaded locally.",
    "useCase": "Installing custom or offline .deb packages.",
    "example": "dpkg -i custom_tool_v1.deb",
    "output": "Selecting previously unselected package custom-tool.\n(Reading database ... 15023 files and directories currently installed.)\nPreparing to unpack custom_tool_v1.deb ...\nUnpacking custom-tool (1.0) ...\nSetting up custom-tool (1.0) ..."
  },
  {
    "name": "du",
    "subtitle": "",
    "letter": "D",
    "description": "Stands for \"disk usage\". It estimates the storage usage of files and directories.",
    "useCase": "Finding which folder is consuming the most storage. > Tip: Use -sh for a human-readable summary.",
    "example": "# Check the size of the downloads folder\ndu -sh ~/storage/downloads",
    "output": "1.2G    /data/data/com.termux/files/home/storage/downloads"
  },
  {
    "name": "echo",
    "subtitle": "",
    "letter": "E",
    "description": "Prints text or variables to the terminal.",
    "useCase": "Displaying messages in scripts, debugging shell scripts, or writing text into files.",
    "example": "echo \"Hello Termux\"",
    "output": "Hello Termux"
  },
  {
    "name": "env",
    "subtitle": "",
    "letter": "E",
    "description": "Displays all environment variables currently set in the shell session.",
    "useCase": "Checking variables such as PATH, HOME, or variables used by programs and scripts.",
    "example": "env",
    "output": "HOME=/data/data/com.termux/files/home\nPATH=/data/data/com.termux/files/usr/bin\nLANG=en_US.UTF-8"
  },
  {
    "name": "exit",
    "subtitle": "",
    "letter": "E",
    "description": "Exits the current shell session.",
    "useCase": "Closing a Termux session or exiting from a subshell or script.",
    "example": "exit",
    "output": "(The terminal session closes.)"
  },
  {
    "name": "expr",
    "subtitle": "",
    "letter": "E",
    "description": "A command-line tool used to evaluate expressions such as arithmetic operations and string comparisons.",
    "useCase": "Performing simple calculations or comparisons inside shell scripts.",
    "example": "expr 10 + 5",
    "output": "15"
  },
  {
    "name": "expand",
    "subtitle": "",
    "letter": "E",
    "description": "Converts tab characters in a file into spaces.",
    "useCase": "Cleaning formatting in text files or preparing code files where spaces are required instead of tabs.",
    "example": "expand file.txt",
    "output": "(Tabs in the file are replaced with spaces.)"
  },
  {
    "name": "export",
    "subtitle": "",
    "letter": "E",
    "description": "Sets environment variables that are available to child processes.",
    "useCase": "Defining variables used by scripts or programs.",
    "example": "export EDITOR=nano",
    "output": "echo $EDITOR"
  },
  {
    "name": "false",
    "subtitle": "",
    "letter": "F",
    "description": "A command that does nothing and simply returns a non-zero exit status (failure).",
    "useCase": "Testing error handling in shell scripts or intentionally forcing a command to fail inside logical conditions.",
    "example": "false\necho $?",
    "output": "1"
  },
  {
    "name": "fg",
    "subtitle": "",
    "letter": "F",
    "description": "Brings a background or suspended job back to the foreground.",
    "useCase": "Continuing a paused program that was stopped using Ctrl + Z.",
    "example": "fg %1",
    "output": "./long_running_script.sh"
  },
  {
    "name": "file",
    "subtitle": "",
    "letter": "F",
    "description": "Determines the type of a file by inspecting its contents.",
    "useCase": "Identifying unknown files, checking whether a file is a script, binary, or compressed archive.",
    "example": "file script.sh",
    "output": "script.sh: Bourne-Again shell script, ASCII text executable"
  },
  {
    "name": "find",
    "subtitle": "",
    "letter": "F",
    "description": "Searches for files and directories in a directory hierarchy based on name, size, type, or other conditions.",
    "useCase": "Locating files when you don't remember their exact location.",
    "example": "find ~ -name \"myscript.sh\"",
    "output": "/data/data/com.termux/files/home/projects/myscript.sh"
  },
  {
    "name": "free",
    "subtitle": "",
    "letter": "F",
    "description": "Displays information about memory usage, including total, used, and free RAM.",
    "useCase": "Checking how much RAM is available before running heavy programs.",
    "example": "free -h",
    "output": "total        used        free\nMem:          3.8G        1.2G        2.6G\nSwap:         1.0G        0.0G        1.0G"
  },
  {
    "name": "fold",
    "subtitle": "",
    "letter": "F",
    "description": "Wraps long lines in text files so that they fit within a specified width.",
    "useCase": "Formatting long lines of text so they display properly in the terminal.",
    "example": "fold -w 20 long_text.txt",
    "output": "This is a very long\nline of text that\nhas been wrapped\ninto smaller parts"
  },
  {
    "name": "ftp",
    "subtitle": "",
    "letter": "F",
    "description": "A command-line File Transfer Protocol client used to transfer files between a local machine and a remote server.",
    "useCase": "Uploading or downloading files from FTP servers.",
    "example": "ftp ftp.example.com",
    "output": "Connected to ftp.example.com\nName (ftp.example.com:user):"
  },
  {
    "name": "getconf",
    "subtitle": "",
    "letter": "G",
    "description": "Displays configuration values for the current system, such as limits, POSIX settings, and system variables.",
    "useCase": "Checking system configuration values used by programs and scripts.",
    "example": "getconf PAGE_SIZE",
    "output": "4096"
  },
  {
    "name": "git",
    "subtitle": "",
    "letter": "G",
    "description": "A distributed version control system used to track changes in source code and collaborate with other developers.",
    "useCase": "Cloning repositories, managing versions of scripts, and contributing to GitHub projects.",
    "example": "git clone https://github.com/termux/termux-packages.git",
    "output": "Cloning into 'termux-packages'...\nremote: Enumerating objects...\nReceiving objects: 100% (xxxxx/xxxxx)"
  },
  {
    "name": "grep",
    "subtitle": "",
    "letter": "G",
    "description": "Searches text for patterns or keywords within files.",
    "useCase": "Finding specific lines inside logs, configuration files, or command outputs.",
    "example": "grep \"error\" logfile.txt",
    "output": "[ERROR] connection failed"
  },
  {
    "name": "groups",
    "subtitle": "",
    "letter": "G",
    "description": "Displays the groups that the current user belongs to.",
    "useCase": "Checking group membership, especially when troubleshooting permission issues.",
    "example": "groups",
    "output": "u0_a123 inet everybody"
  },
  {
    "name": "gzip",
    "subtitle": "",
    "letter": "G",
    "description": "A file compression utility that reduces file size using the gzip compression algorithm.",
    "useCase": "Compressing large files to save storage or preparing files for transfer.",
    "example": "gzip file.txt",
    "output": "file.txt.gz created"
  },
  {
    "name": "gunzip",
    "subtitle": "",
    "letter": "G",
    "description": "Decompresses files that were compressed using gzip.",
    "useCase": "Extracting .gz compressed files.",
    "example": "gunzip file.txt.gz",
    "output": "file.txt restored"
  },
  {
    "name": "gpg",
    "subtitle": "",
    "letter": "G",
    "description": "GNU Privacy Guard — a tool for encryption, decryption, and signing data.",
    "useCase": "Securing files, verifying software downloads, and encrypting sensitive data.",
    "example": "gpg -c secret.txt",
    "output": "Enter passphrase:"
  },
  {
    "name": "head",
    "subtitle": "",
    "letter": "H",
    "description": "Displays the first few lines of a file (by default the first 10 lines).",
    "useCase": "Quickly previewing the beginning of large log files or datasets without opening the entire file.",
    "example": "head logfile.txt",
    "output": "[INFO] Server started\n[INFO] Loading modules\n[INFO] Listening on port 8080"
  },
  {
    "name": "history",
    "subtitle": "",
    "letter": "H",
    "description": "Displays the list of previously executed commands in the terminal.",
    "useCase": "Re-running previous commands, auditing what commands were executed, or debugging shell usage.",
    "example": "history",
    "output": "1  pkg update\n2  pkg install git\n3  ls -la\n4  cd projects"
  },
  {
    "name": "hostname",
    "subtitle": "",
    "letter": "H",
    "description": "Displays or sets the system's host name.",
    "useCase": "Checking the device hostname or identifying systems in network environments.",
    "example": "hostname",
    "output": "localhost"
  },
  {
    "name": "host",
    "subtitle": "",
    "letter": "H",
    "description": "A DNS lookup utility used to find the IP address of a domain name.",
    "useCase": "Checking domain DNS records or verifying connectivity to websites. > Note: You may need to install it first. ``bash pkg install dnsutils ``",
    "example": "pkg install dnsutils",
    "output": "host google.com"
  },
  {
    "name": "htop",
    "subtitle": "",
    "letter": "H",
    "description": "An interactive system monitoring tool that displays CPU usage, memory usage, and running processes.",
    "useCase": "Monitoring system performance and managing running processes. > Install if not available: ``bash pkg install htop ``",
    "example": "pkg install htop",
    "output": "htop"
  },
  {
    "name": "hexdump",
    "subtitle": "",
    "letter": "H",
    "description": "Displays the binary contents of a file in hexadecimal format.",
    "useCase": "Inspecting binary files, debugging corrupted files, or analyzing file formats.",
    "example": "hexdump file.bin",
    "output": "0000000 8950 4e47 0d0a 1a0a\n0000010 0000 000d 4948 4452"
  },
  {
    "name": "id",
    "subtitle": "",
    "letter": "I",
    "description": "Displays the user identity information, including user ID (UID), group ID (GID), and group memberships.",
    "useCase": "Checking the current user’s permissions or verifying which user is running a command or script.",
    "example": "id",
    "output": "uid=1000(u0_a123) gid=1000(u0_a123) groups=1000(u0_a123)"
  },
  {
    "name": "ifconfig",
    "subtitle": "",
    "letter": "I",
    "description": "Displays or configures network interfaces.",
    "useCase": "Checking your device's IP address, network status, or interface configuration. > Note: Install if not available. ``bash pkg install net-tools ``",
    "example": "pkg install net-tools",
    "output": "ifconfig"
  },
  {
    "name": "ip",
    "subtitle": "",
    "letter": "I",
    "description": "A modern replacement for networking tools like ifconfig. It is used to show or manipulate routing, network devices, and IP addresses.",
    "useCase": "Viewing network interfaces, IP addresses, and routing information.",
    "example": "ip addr",
    "output": "2: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP>\ninet 192.168.1.10/24 brd 192.168.1.255 scope global wlan0"
  },
  {
    "name": "install",
    "subtitle": "",
    "letter": "I",
    "description": "Copies files and sets ownership and permissions at the same time.",
    "useCase": "Installing scripts or binaries into system directories with proper permissions.",
    "example": "install myscript.sh ~/bin/myscript",
    "output": "(Returns silently if successful.)"
  },
  {
    "name": "info",
    "subtitle": "",
    "letter": "I",
    "description": "Displays detailed documentation for commands using the GNU Info system.",
    "useCase": "Reading manuals and learning about advanced command options.",
    "example": "info ls",
    "output": "GNU coreutils documentation for the 'ls' command opens in the info viewer."
  },
  {
    "name": "ionice",
    "subtitle": "",
    "letter": "I",
    "description": "Sets or displays the I/O scheduling priority of a process.",
    "useCase": "Controlling disk usage priority for processes that read or write large amounts of data.",
    "example": "ionice -c 3 tar -czf backup.tar.gz folder/",
    "output": "(Process runs with idle I/O priority.)"
  },
  {
    "name": "jobs",
    "subtitle": "",
    "letter": "J",
    "description": "Displays the list of active jobs (background or suspended processes) in the current shell session.",
    "useCase": "Checking which programs are running in the background or paused.",
    "example": "jobs",
    "output": "[1]+  Running    python server.py &\n[2]-  Stopped    nano notes.txt"
  },
  {
    "name": "join",
    "subtitle": "",
    "letter": "J",
    "description": "Combines lines of two files based on a common field (similar to a database join).",
    "useCase": "Merging data from two files that share a common column.",
    "example": "1 Alice\n2 Bob",
    "output": "1 Engineer\n2 Designer"
  },
  {
    "name": "jq",
    "subtitle": "",
    "letter": "J",
    "description": "A powerful command-line JSON processor used to parse, filter, and manipulate JSON data.",
    "useCase": "Processing API responses, formatting JSON files, and extracting specific fields. > Install if not available: ``bash pkg install jq ``",
    "example": "pkg install jq",
    "output": "echo '{\"name\":\"Termux\",\"type\":\"terminal\"}' | jq '.name'"
  },
  {
    "name": "jps",
    "subtitle": "",
    "letter": "J",
    "description": "Lists running Java processes along with their process IDs.",
    "useCase": "Checking which Java applications are currently running. > Requires Java installed.",
    "example": "jps",
    "output": "1234 Main\n5678 Jps"
  },
  {
    "name": "jar",
    "subtitle": "",
    "letter": "J",
    "description": "A tool used to create, extract, and manage Java Archive (.jar) files.",
    "useCase": "Packaging Java programs or extracting files from .jar archives.",
    "example": "jar cf app.jar *.class",
    "output": "jar xf app.jar"
  },
  {
    "name": "jobs",
    "subtitle": "",
    "letter": "K",
    "description": "Displays the list of active jobs (background or suspended processes) in the current shell session.",
    "useCase": "Checking which programs are running in the background or paused.",
    "example": "jobs",
    "output": "[1]+  Running    python server.py &\n[2]-  Stopped    nano notes.txt"
  },
  {
    "name": "join",
    "subtitle": "",
    "letter": "K",
    "description": "Combines lines of two files based on a common field (similar to a database join).",
    "useCase": "Merging data from two files that share a common column.",
    "example": "1 Alice\n2 Bob",
    "output": "1 Engineer\n2 Designer"
  },
  {
    "name": "jq",
    "subtitle": "",
    "letter": "K",
    "description": "A powerful command-line JSON processor used to parse, filter, and manipulate JSON data.",
    "useCase": "Processing API responses, formatting JSON files, and extracting specific fields. > Install if not available: ``bash pkg install jq ``",
    "example": "pkg install jq",
    "output": "echo '{\"name\":\"Termux\",\"type\":\"terminal\"}' | jq '.name'"
  },
  {
    "name": "jps",
    "subtitle": "",
    "letter": "K",
    "description": "Lists running Java processes along with their process IDs.",
    "useCase": "Checking which Java applications are currently running. > Requires Java installed.",
    "example": "jps",
    "output": "1234 Main\n5678 Jps"
  },
  {
    "name": "jar",
    "subtitle": "",
    "letter": "K",
    "description": "A tool used to create, extract, and manage Java Archive (.jar) files.",
    "useCase": "Packaging Java programs or extracting files from .jar archives.",
    "example": "jar cf app.jar *.class",
    "output": "jar xf app.jar"
  },
  {
    "name": "ls",
    "subtitle": "",
    "letter": "L",
    "description": "Lists the contents of a directory, including files and subdirectories.",
    "useCase": "Viewing files in the current directory or inspecting folder contents.",
    "example": "ls",
    "output": "backup.txt  myscript.sh  projects  storage"
  },
  {
    "name": "ln",
    "subtitle": "",
    "letter": "L",
    "description": "Creates links between files. There are two types of links: - Hard links - Symbolic links (symlinks)",
    "useCase": "Creating shortcuts or references to files and directories.",
    "example": "ln -s original.txt shortcut.txt",
    "output": "(A symbolic link named shortcut.txt is created.)"
  },
  {
    "name": "less",
    "subtitle": "",
    "letter": "L",
    "description": "A pager program used to view large files one screen at a time.",
    "useCase": "Reading large log files or configuration files without loading the entire file into memory.",
    "example": "less logfile.txt",
    "output": "(The file opens in an interactive viewer.)"
  },
  {
    "name": "locate",
    "subtitle": "",
    "letter": "L",
    "description": "Searches for files using a prebuilt database of file paths, making it much faster than find.",
    "useCase": "Quickly locating files anywhere in the system. > Install if not available: ``bash pkg install mlocate ``",
    "example": "pkg install mlocate",
    "output": "locate myscript.sh"
  },
  {
    "name": "lsof",
    "subtitle": "",
    "letter": "L",
    "description": "Stands for \"list open files\". It shows which files are currently open by processes.",
    "useCase": "Identifying which program is using a file, network port, or device.",
    "example": "lsof",
    "output": "COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME\nbash    1234 user  cwd    DIR  253,0     4096 1234 /home/user"
  },
  {
    "name": "login",
    "subtitle": "",
    "letter": "L",
    "description": "Starts a new login session for a user.",
    "useCase": "Authenticating a user in multi-user systems.",
    "example": "login",
    "output": "login: username\nPassword:"
  },
  {
    "name": "logout",
    "subtitle": "",
    "letter": "L",
    "description": "Ends the current login session.",
    "useCase": "Exiting a user session in multi-user environments.",
    "example": "logout",
    "output": "(Session terminated.)"
  },
  {
    "name": "man",
    "subtitle": "",
    "letter": "M",
    "description": "Displays the manual page (documentation) for a command.",
    "useCase": "Learning how a command works, its options, and usage examples directly from the terminal. > Install if not available: ``bash pkg install man ``",
    "example": "pkg install man",
    "output": "man ls"
  },
  {
    "name": "mkdir",
    "subtitle": "",
    "letter": "M",
    "description": "Stands for \"make directory\". It creates new directories.",
    "useCase": "Organizing files by creating folders for projects, scripts, or downloads.",
    "example": "mkdir projects",
    "output": "(A directory named 'projects' is created.)"
  },
  {
    "name": "mv",
    "subtitle": "",
    "letter": "M",
    "description": "Moves or renames files and directories.",
    "useCase": "Organizing files or renaming scripts.",
    "example": "mv oldname.txt newname.txt",
    "output": "mv script.sh ~/projects/"
  },
  {
    "name": "more",
    "subtitle": "",
    "letter": "M",
    "description": "Displays file content one screen at a time.",
    "useCase": "Viewing long files in the terminal without opening a full editor.",
    "example": "more logfile.txt",
    "output": "(The file is displayed page by page.)"
  },
  {
    "name": "mount",
    "subtitle": "",
    "letter": "M",
    "description": "Attaches a filesystem to a directory so that it becomes accessible.",
    "useCase": "Accessing external storage devices or mounted filesystems.",
    "example": "mount",
    "output": "/dev/block/sda on /data type ext4 (rw,seclabel)"
  },
  {
    "name": "make",
    "subtitle": "",
    "letter": "M",
    "description": "A build automation tool that automatically compiles programs using instructions in a Makefile.",
    "useCase": "Compiling software from source code.",
    "example": "make",
    "output": "gcc -o program program.c\nCompilation successful"
  },
  {
    "name": "md5sum",
    "subtitle": "",
    "letter": "M",
    "description": "Calculates and verifies MD5 checksums for files.",
    "useCase": "Verifying file integrity after downloads.",
    "example": "md5sum file.zip",
    "output": "5d41402abc4b2a76b9719d911017c592  file.zip"
  },
  {
    "name": "nano",
    "subtitle": "",
    "letter": "N",
    "description": "A simple and beginner-friendly terminal text editor.",
    "useCase": "Editing configuration files, writing scripts, or quickly modifying text files directly from the terminal.",
    "example": "nano script.sh",
    "output": "(The Nano text editor opens allowing you to edit the file.)"
  },
  {
    "name": "netstat",
    "subtitle": "",
    "letter": "N",
    "description": "Displays network connections, routing tables, and interface statistics.",
    "useCase": "Checking which ports are open or which programs are using network connections. > Install if not available: ``bash pkg install net-tools ``",
    "example": "pkg install net-tools",
    "output": "netstat -tuln"
  },
  {
    "name": "nice",
    "subtitle": "",
    "letter": "N",
    "description": "Runs a program with a modified CPU scheduling priority.",
    "useCase": "Running heavy programs with lower priority so they don't slow down the system.",
    "example": "nice -n 10 python heavy_script.py",
    "output": "(The script runs with reduced CPU priority.)"
  },
  {
    "name": "nl",
    "subtitle": "",
    "letter": "N",
    "description": "Numbers the lines of a file.",
    "useCase": "Adding line numbers when reviewing scripts or logs.",
    "example": "nl notes.txt",
    "output": "1  Install Termux\n2  Setup storage\n3  Install packages"
  },
  {
    "name": "nohup",
    "subtitle": "",
    "letter": "N",
    "description": "Runs a command that continues running even after the terminal session is closed.",
    "useCase": "Running long-running scripts or servers that should not stop when the terminal exits.",
    "example": "nohup python server.py &",
    "output": "nohup: ignoring input and appending output to 'nohup.out'"
  },
  {
    "name": "nproc",
    "subtitle": "",
    "letter": "N",
    "description": "Displays the number of available CPU cores.",
    "useCase": "Determining how many CPU cores are available for compiling software or running parallel tasks.",
    "example": "nproc",
    "output": "8"
  },
  {
    "name": "od",
    "subtitle": "",
    "letter": "O",
    "description": "Short for \"octal dump\". It displays the contents of a file in various formats such as octal, hexadecimal, decimal, or ASCII.",
    "useCase": "Inspecting binary files, debugging corrupted files, or analyzing raw file data.",
    "example": "od file.bin",
    "output": "0000000 21150 04716 00012 00000\n0000020 00000 00000"
  },
  {
    "name": "openssl",
    "subtitle": "",
    "letter": "O",
    "description": "A powerful toolkit used for cryptography, encryption, SSL/TLS certificate management, and hashing.",
    "useCase": "Generating SSL certificates, encrypting files, creating hashes, or testing secure connections.",
    "example": "openssl dgst -sha256 file.txt",
    "output": "SHA256(file.txt)= 3a7bd3e2360a3d29eea436fcfb7e44c"
  },
  {
    "name": "open",
    "subtitle": "",
    "letter": "O",
    "description": "Opens files or URLs using the default Android application from within Termux.",
    "useCase": "Opening a webpage in the browser or launching files stored on the device.",
    "example": "termux-open https://google.com",
    "output": "(The default Android browser opens the website.)"
  },
  {
    "name": "objdump",
    "subtitle": "",
    "letter": "O",
    "description": "Displays detailed information about binary files and compiled programs.",
    "useCase": "Analyzing compiled executables, debugging binaries, or reverse engineering.",
    "example": "objdump -d program",
    "output": "08048400 <main>:\n 8048400: 55                    push   %ebp\n 8048401: 89 e5                 mov    %esp,%ebp"
  },
  {
    "name": "openssl rand",
    "subtitle": "",
    "letter": "O",
    "description": "Generates cryptographically secure random numbers or strings.",
    "useCase": "Generating passwords, tokens, or cryptographic keys.",
    "example": "openssl rand -hex 16",
    "output": "9f2a3c1d8e4b7a6c5d3e1f0a2b4c6d7e"
  },
  {
    "name": "pwd",
    "subtitle": "",
    "letter": "P",
    "description": "Stands for \"print working directory\". It shows the current directory path where you are currently located in the terminal.",
    "useCase": "Confirming your current location in the filesystem, especially when navigating multiple directories.",
    "example": "pwd",
    "output": "/data/data/com.termux/files/home"
  },
  {
    "name": "ping",
    "subtitle": "",
    "letter": "P",
    "description": "Sends network packets to a host to check connectivity and response time.",
    "useCase": "Testing whether a website or server is reachable from your device.",
    "example": "ping google.com",
    "output": "PING google.com (142.250.183.206): 56 data bytes\n64 bytes from 142.250.183.206: icmp_seq=0 ttl=118 time=24.5 ms"
  },
  {
    "name": "ps",
    "subtitle": "",
    "letter": "P",
    "description": "Displays information about currently running processes.",
    "useCase": "Checking which programs are running in the system.",
    "example": "ps",
    "output": "USER       PID  PPID  VSZ   RSS  WCHAN    PC  NAME\nu0_a123   1345  1234  548M  45M  futex_wait 0  python"
  },
  {
    "name": "passwd",
    "subtitle": "",
    "letter": "P",
    "description": "Changes the password for a user account.",
    "useCase": "Updating account security credentials.",
    "example": "passwd",
    "output": "Changing password for user\nNew password:\nRetype new password:"
  },
  {
    "name": "pgrep",
    "subtitle": "",
    "letter": "P",
    "description": "Searches for processes by name or pattern and returns their process IDs (PID).",
    "useCase": "Quickly finding the PID of a running program.",
    "example": "pgrep python",
    "output": "2451"
  },
  {
    "name": "pkill",
    "subtitle": "",
    "letter": "P",
    "description": "Kills processes based on name or pattern instead of PID.",
    "useCase": "Stopping running programs without needing to find their PID manually.",
    "example": "pkill python",
    "output": "(All running python processes are terminated.)"
  },
  {
    "name": "python",
    "subtitle": "",
    "letter": "P",
    "description": "Runs the Python programming language interpreter.",
    "useCase": "Executing Python scripts, testing code, or running Python-based tools.",
    "example": "python",
    "output": "Python 3.x.x (default, ...)\n>>>"
  },
  {
    "name": "quota",
    "subtitle": "",
    "letter": "Q",
    "description": "Displays the disk usage and limits for a user or group on a filesystem.",
    "useCase": "Checking how much disk space a user is allowed to use and how much has already been used.",
    "example": "quota",
    "output": "Disk quotas for user user (uid 1000):\nFilesystem  blocks   quota   limit   grace   files   quota   limit   grace\n/dev/sda1   102400   200000  250000           120     0       0"
  },
  {
    "name": "quotacheck",
    "subtitle": "",
    "letter": "Q",
    "description": "Scans a filesystem to check and repair disk quota information.",
    "useCase": "Ensuring that disk usage records match actual disk usage.",
    "example": "quotacheck -avug",
    "output": "Checking quotas for filesystem /dev/sda1"
  },
  {
    "name": "quotaon",
    "subtitle": "",
    "letter": "Q",
    "description": "Enables disk quota enforcement on a filesystem.",
    "useCase": "Activating quota limits so users cannot exceed their allocated disk space.",
    "example": "quotaon /dev/sda1",
    "output": "Quota system enabled on /dev/sda1"
  },
  {
    "name": "quotaoff",
    "subtitle": "",
    "letter": "Q",
    "description": "Disables disk quota enforcement on a filesystem.",
    "useCase": "Temporarily turning off quota restrictions.",
    "example": "quotaoff /dev/sda1",
    "output": "Quota system disabled on /dev/sda1"
  },
  {
    "name": "rm",
    "subtitle": "",
    "letter": "R",
    "description": "Stands for \"remove\". It deletes files or directories.",
    "useCase": "Cleaning unnecessary files, removing old scripts, or clearing temporary data.",
    "example": "rm file.txt",
    "output": "(File is deleted silently if successful.)"
  },
  {
    "name": "rmdir",
    "subtitle": "",
    "letter": "R",
    "description": "Removes empty directories.",
    "useCase": "Deleting folders that no longer contain files.",
    "example": "rmdir oldfolder",
    "output": "(The empty directory is removed.)"
  },
  {
    "name": "rsync",
    "subtitle": "",
    "letter": "R",
    "description": "A powerful file synchronization and transfer tool.",
    "useCase": "Copying large directories, creating backups, or syncing files between locations.",
    "example": "rsync -av source_folder/ backup_folder/",
    "output": "sending incremental file list\nfile1.txt\nfile2.txt\n\nsent 245 bytes  received 35 bytes"
  },
  {
    "name": "read",
    "subtitle": "",
    "letter": "R",
    "description": "Reads user input from the terminal and stores it in a variable.",
    "useCase": "Creating interactive shell scripts that require user input.",
    "example": "read name\necho \"Hello $name\"",
    "output": "Lokesh\nHello Lokesh"
  },
  {
    "name": "reboot",
    "subtitle": "",
    "letter": "R",
    "description": "Restarts the system.",
    "useCase": "Rebooting the device after system updates or configuration changes.",
    "example": "reboot",
    "output": "(The system begins the reboot process.)"
  },
  {
    "name": "rename",
    "subtitle": "",
    "letter": "R",
    "description": "Renames multiple files using patterns.",
    "useCase": "Batch renaming files quickly.",
    "example": "rename 's/.txt/.log/' *.txt",
    "output": "file1.txt → file1.log\nfile2.txt → file2.log"
  },
  {
    "name": "rev",
    "subtitle": "",
    "letter": "R",
    "description": "Reverses the characters of each line in a file.",
    "useCase": "Manipulating or analyzing text in reverse order.",
    "example": "echo \"Termux\" | rev",
    "output": "xumreT"
  },
  {
    "name": "sed",
    "subtitle": "",
    "letter": "S",
    "description": "Stream Editor used to search, replace, filter, and transform text in files or input streams.",
    "useCase": "Automating text editing tasks such as replacing words in configuration files or logs.",
    "example": "sed 's/Termux/Linux/' file.txt",
    "output": "(Lines from file.txt with \"Termux\" replaced by \"Linux\")"
  },
  {
    "name": "sort",
    "subtitle": "",
    "letter": "S",
    "description": "Sorts lines of text files alphabetically or numerically.",
    "useCase": "Organizing lists, logs, or datasets.",
    "example": "sort names.txt",
    "output": "Alice\nBob\nCharlie"
  },
  {
    "name": "ssh",
    "subtitle": "",
    "letter": "S",
    "description": "Secure Shell client used to connect to remote servers securely.",
    "useCase": "Accessing remote machines, servers, or VPS instances from Termux.",
    "example": "ssh user@192.168.1.10",
    "output": "user@192.168.1.10's password:"
  },
  {
    "name": "scp",
    "subtitle": "",
    "letter": "S",
    "description": "Secure Copy Protocol used to transfer files between local and remote systems over SSH.",
    "useCase": "Uploading or downloading files securely from servers.",
    "example": "scp file.txt user@server:/home/user/",
    "output": "scp user@server:/home/user/file.txt ."
  },
  {
    "name": "stat",
    "subtitle": "",
    "letter": "S",
    "description": "Displays detailed file or filesystem information.",
    "useCase": "Checking file size, permissions, timestamps, and metadata.",
    "example": "stat file.txt",
    "output": "File: file.txt\nSize: 245        Blocks: 8\nAccess: (0644/-rw-r--r--)\nModify: 2026-03-10"
  },
  {
    "name": "sleep",
    "subtitle": "",
    "letter": "S",
    "description": "Pauses execution of a script or command for a specified time.",
    "useCase": "Adding delays in shell scripts.",
    "example": "sleep 5",
    "output": "(Command pauses for 5 seconds.)"
  },
  {
    "name": "screen",
    "subtitle": "",
    "letter": "S",
    "description": "A terminal multiplexer that allows multiple terminal sessions inside one window.",
    "useCase": "Running programs that should continue even after closing the terminal. > Install if not available: ``bash pkg install screen ``",
    "example": "pkg install screen",
    "output": "screen"
  },
  {
    "name": "tar",
    "subtitle": "",
    "letter": "T",
    "description": "Short for Tape Archive. It is used to create, extract, and manage archive files.",
    "useCase": "Bundling multiple files into a single archive or extracting downloaded .tar, .tar.gz, or .tar.xz files.",
    "example": "tar -cvf archive.tar folder/",
    "output": "folder/\nfolder/file1.txt\nfolder/file2.txt"
  },
  {
    "name": "top",
    "subtitle": "",
    "letter": "T",
    "description": "Displays real-time system processes, CPU usage, and memory usage.",
    "useCase": "Monitoring system performance and identifying resource-heavy programs.",
    "example": "top",
    "output": "PID USER     PR  NI    VIRT    RES  %CPU %MEM     TIME+ COMMAND\n1234 user     20   0  350000  25000   5.2  1.3   0:01.22 python"
  },
  {
    "name": "touch",
    "subtitle": "",
    "letter": "T",
    "description": "Creates a new empty file or updates the timestamp of an existing file.",
    "useCase": "Quickly creating placeholder files or updating modification times.",
    "example": "touch notes.txt",
    "output": "(A new file named notes.txt is created if it doesn't exist.)"
  },
  {
    "name": "tee",
    "subtitle": "",
    "letter": "T",
    "description": "Reads input and writes it to both the terminal and a file simultaneously.",
    "useCase": "Saving command output while still viewing it on the screen.",
    "example": "echo \"Hello Termux\" | tee output.txt",
    "output": "Hello Termux"
  },
  {
    "name": "time",
    "subtitle": "",
    "letter": "T",
    "description": "Measures how long a command takes to execute.",
    "useCase": "Benchmarking scripts or measuring program performance.",
    "example": "time ls",
    "output": "real    0m0.012s\nuser    0m0.005s\nsys     0m0.003s"
  },
  {
    "name": "tr",
    "subtitle": "",
    "letter": "T",
    "description": "Short for translate. It replaces or deletes characters from input text.",
    "useCase": "Text processing such as converting lowercase letters to uppercase.",
    "example": "echo \"termux\" | tr 'a-z' 'A-Z'",
    "output": "TERMUX"
  },
  {
    "name": "tree",
    "subtitle": "",
    "letter": "T",
    "description": "Displays directories in a tree-like structure.",
    "useCase": "Visualizing folder hierarchies. > Install if not available: ``bash pkg install tree ``",
    "example": "pkg install tree",
    "output": "tree"
  },
  {
    "name": "uname",
    "subtitle": "",
    "letter": "U",
    "description": "Displays system information such as the operating system name, kernel version, and machine architecture.",
    "useCase": "Checking system details before installing software or debugging compatibility issues.",
    "example": "uname",
    "output": "Linux"
  },
  {
    "name": "uptime",
    "subtitle": "",
    "letter": "U",
    "description": "Shows how long the system has been running along with the current load average.",
    "useCase": "Monitoring system uptime and load statistics.",
    "example": "uptime",
    "output": "21:32:10 up 5:14, 1 user, load average: 0.15, 0.10, 0.05"
  },
  {
    "name": "uniq",
    "subtitle": "",
    "letter": "U",
    "description": "Filters out duplicate adjacent lines in a file or input stream.",
    "useCase": "Cleaning duplicate entries in sorted data.",
    "example": "uniq names.txt",
    "output": "Alice\nBob\nCharlie"
  },
  {
    "name": "unzip",
    "subtitle": "",
    "letter": "U",
    "description": "Extracts files from ZIP archives.",
    "useCase": "Opening downloaded .zip files containing scripts, tools, or datasets.",
    "example": "unzip archive.zip",
    "output": "Archive: archive.zip\n extracting: file1.txt\n extracting: file2.txt"
  },
  {
    "name": "useradd",
    "subtitle": "",
    "letter": "U",
    "description": "Creates a new user account on the system.",
    "useCase": "Managing users on multi-user Linux systems.",
    "example": "useradd newuser",
    "output": "(User account created.)"
  },
  {
    "name": "userdel",
    "subtitle": "",
    "letter": "U",
    "description": "Deletes a user account from the system.",
    "useCase": "Removing users who no longer need access to the system.",
    "example": "userdel newuser",
    "output": "(User account removed.)"
  },
  {
    "name": "vi",
    "subtitle": "",
    "letter": "V",
    "description": "A powerful terminal-based text editor used to create and edit files.",
    "useCase": "Editing configuration files, scripts, or source code directly from the terminal.",
    "example": "vi script.sh",
    "output": "(The vi editor opens the file for editing.)"
  },
  {
    "name": "vim",
    "subtitle": "",
    "letter": "V",
    "description": "An advanced version of vi with additional features like syntax highlighting, plugins, and better navigation.",
    "useCase": "Editing source code or configuration files efficiently. > Install if not available: ``bash pkg install vim ``",
    "example": "pkg install vim",
    "output": "vim notes.txt"
  },
  {
    "name": "vmstat",
    "subtitle": "",
    "letter": "V",
    "description": "Displays information about system memory, processes, CPU usage, and I/O activity.",
    "useCase": "Monitoring system performance and diagnosing performance bottlenecks.",
    "example": "vmstat",
    "output": "procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\n r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n 1  0      0  52324  10244  30012    0    0     2     3   25   50  3  1 96  0  0"
  },
  {
    "name": "vdir",
    "subtitle": "",
    "letter": "V",
    "description": "Lists directory contents in a long format, similar to ls -l.",
    "useCase": "Viewing detailed information about files including permissions, size, and modification dates.",
    "example": "vdir",
    "output": "-rw-r--r-- 1 user user 245 Mar 10 21:01 notes.txt\n-rwxr-xr-x 1 user user 512 Mar 10 20:58 script.sh"
  },
  {
    "name": "who",
    "subtitle": "",
    "letter": "W",
    "description": "Displays information about users currently logged into the system.",
    "useCase": "Checking active user sessions on multi-user systems.",
    "example": "who",
    "output": "user   pts/0   2026-03-10 20:45"
  },
  {
    "name": "whoami",
    "subtitle": "",
    "letter": "W",
    "description": "Displays the username of the current user.",
    "useCase": "Verifying which user account is currently executing commands or scripts.",
    "example": "whoami",
    "output": "u0_a123"
  },
  {
    "name": "watch",
    "subtitle": "",
    "letter": "W",
    "description": "Runs a command repeatedly at fixed intervals and displays the output.",
    "useCase": "Monitoring system activity such as processes, memory usage, or directory changes.",
    "example": "watch ls",
    "output": "Every 2.0s: ls\n\nfile1.txt\nfile2.txt\nscript.sh"
  },
  {
    "name": "wc",
    "subtitle": "",
    "letter": "W",
    "description": "Short for word count. It counts the number of lines, words, and characters in a file.",
    "useCase": "Analyzing text files, logs, or datasets.",
    "example": "wc file.txt",
    "output": "10  45  320 file.txt"
  },
  {
    "name": "wget",
    "subtitle": "",
    "letter": "W",
    "description": "A command-line tool used to download files from the internet.",
    "useCase": "Downloading scripts, tools, or datasets directly from URLs.",
    "example": "wget https://example.com/file.zip",
    "output": "Resolving example.com...\nConnecting to example.com...\nSaving to: 'file.zip'"
  },
  {
    "name": "whereis",
    "subtitle": "",
    "letter": "W",
    "description": "Locates the binary, source, and manual page files for a command.",
    "useCase": "Finding where a command is installed on the system.",
    "example": "whereis python",
    "output": "python: /data/data/com.termux/files/usr/bin/python"
  },
  {
    "name": "which",
    "subtitle": "",
    "letter": "W",
    "description": "Displays the full path of the command executable that will run when you type a command.",
    "useCase": "Identifying which version of a command is being executed.",
    "example": "which python",
    "output": "/data/data/com.termux/files/usr/bin/python"
  },
  {
    "name": "xargs",
    "subtitle": "",
    "letter": "X",
    "description": "Builds and executes command lines from standard input. It takes input (often from pipes) and passes it as arguments to another command.",
    "useCase": "Processing multiple files or inputs efficiently, especially when combined with commands like find.",
    "example": "echo \"file1.txt file2.txt\" | xargs rm",
    "output": "(file1.txt and file2.txt are removed.)"
  },
  {
    "name": "xxd",
    "subtitle": "",
    "letter": "X",
    "description": "Creates a hexadecimal dump of a file and can also convert a hex dump back into binary.",
    "useCase": "Inspecting binary files, debugging corrupted files, or analyzing file structures.",
    "example": "xxd file.bin",
    "output": "00000000: 8950 4e47 0d0a 1a0a 0000 000d 4948 4452  .PNG........IHDR"
  },
  {
    "name": "xclip",
    "subtitle": "",
    "letter": "X",
    "description": "A command-line utility used to access the system clipboard from the terminal.",
    "useCase": "Copying command output to the clipboard or pasting clipboard content into files. > Install if not available: ``bash pkg install xclip ``",
    "example": "pkg install xclip",
    "output": "echo \"Hello Termux\" | xclip -selection clipboard"
  },
  {
    "name": "yes",
    "subtitle": "",
    "letter": "Y",
    "description": "Continuously outputs a string (by default the letter \"y\") until the process is stopped.",
    "useCase": "Automatically answering yes to prompts in scripts or commands that require confirmation.",
    "example": "yes",
    "output": "y\ny\ny\ny\ny"
  },
  {
    "name": "yes | command",
    "subtitle": "",
    "letter": "Y",
    "description": "Used to automatically confirm prompts for commands that ask for user confirmation.",
    "useCase": "Automating installations or commands that repeatedly ask for confirmation.",
    "example": "yes | pkg upgrade",
    "output": "Do you want to continue? [Y/n]\ny"
  },
  {
    "name": "yarn",
    "subtitle": "",
    "letter": "Y",
    "description": "A JavaScript package manager used to manage dependencies in Node.js projects.",
    "useCase": "Installing and managing libraries in JavaScript applications. > Install if not available: ``bash pkg install yarn ``",
    "example": "pkg install yarn",
    "output": "yarn install"
  },
  {
    "name": "zcat",
    "subtitle": "",
    "letter": "Z",
    "description": "Displays the contents of compressed .gz files without extracting them.",
    "useCase": "Quickly reading compressed log files or archives without manually decompressing them.",
    "example": "zcat logfile.gz",
    "output": "[INFO] Server started\n[INFO] Connection established\n[ERROR] Timeout occurred"
  },
  {
    "name": "zip",
    "subtitle": "",
    "letter": "Z",
    "description": "Compresses files and directories into a .zip archive.",
    "useCase": "Packaging multiple files for sharing, downloading, or storage. > Install if not available: ``bash pkg install zip ``",
    "example": "pkg install zip",
    "output": "zip archive.zip file1.txt file2.txt"
  },
  {
    "name": "zgrep",
    "subtitle": "",
    "letter": "Z",
    "description": "Searches inside compressed .gz files using grep functionality.",
    "useCase": "Finding specific text in compressed log files.",
    "example": "zgrep \"error\" logfile.gz",
    "output": "[ERROR] Database connection failed"
  },
  {
    "name": "zless",
    "subtitle": "",
    "letter": "Z",
    "description": "Allows you to view compressed files interactively using the less pager.",
    "useCase": "Browsing .gz files page by page without extracting them.",
    "example": "zless logfile.gz",
    "output": "(The compressed file opens in the less viewer.)"
  },
  {
    "name": "zmore",
    "subtitle": "",
    "letter": "Z",
    "description": "Similar to zless, but uses the more pager to view compressed files.",
    "useCase": "Reading compressed files page by page directly in the terminal.",
    "example": "zmore logfile.gz",
    "output": "(The compressed file is displayed page by page.)"
  }
];
