(() => {
  const COMMANDS = window.TERMUX_COMMANDS || [];
  const commandsGrid = document.getElementById("commandsGrid");
  const searchInput = document.getElementById("searchInput");
  const alphaBar = document.getElementById("alphaBar");
  const commandCount = document.getElementById("commandCount");

  const terminalBody = document.getElementById("terminalBody");
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalInput = document.getElementById("terminalInput");
  const terminalPrompt = document.getElementById("terminalPrompt");
  const clearTermBtn = document.getElementById("clearTermBtn");
  const helpTermBtn = document.getElementById("helpTermBtn");

  let activeLetter = "ALL";
  let history = [];
  let historyIdx = -1;
  let cwd = "~";
  const aliases = {
    ll: "ls -la",
    update: "pkg update && pkg upgrade -y",
  };

  // Virtual Termux filesystem
  const fs = {
    "~": {
      type: "dir",
      children: {
        "notes.txt": { type: "file", content: "Welcome to Termux!\nTry: pkg update, ls -la, neofetch, termux-info" },
        "myscript.sh": { type: "file", content: "#!/data/data/com.termux/files/usr/bin/bash\necho 'Hello from Termux!'" },
        "backup.txt": { type: "file", content: "Backup created on 2026-12-06" },
        projects: {
          type: "dir",
          children: {
            "README.md": { type: "file", content: "# Termux Projects\nPractice Linux & Android CLI here." },
          },
        },
        storage: {
          type: "dir",
          children: {
            downloads: { type: "dir", children: {} },
            shared: { type: "dir", children: {} },
          },
        },
      },
    },
  };

  function getDir(pathStr) {
    if (pathStr === "~" || pathStr === "/data/data/com.termux/files/home") return fs["~"];
    const parts = pathStr.replace(/^~\/?/, "").split("/").filter(Boolean);
    let node = fs["~"];
    for (const p of parts) {
      if (!node.children || !node.children[p] || node.children[p].type !== "dir") return null;
      node = node.children[p];
    }
    return node;
  }

  function resolvePath(target) {
    if (!target || target === "~") return "~";
    if (target === "..") {
      if (cwd === "~") return "~";
      const parts = cwd.split("/");
      parts.pop();
      return parts.length ? parts.join("/") : "~";
    }
    if (target.startsWith("~/")) return target;
    return cwd === "~" ? `~/${target}` : `${cwd}/${target}`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function printLine(text, cls = "out") {
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function updatePrompt() {
    terminalPrompt.textContent = `u0_a189@localhost:${cwd}$`;
  }

  function bootBanner() {
    printLine("Welcome to Termux! (Live Browser Simulator)", "info");
    printLine("Type 'help' for built-in commands, or click '▶ Run' on any A-Z card.", "out");
    printLine("", "out");
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    printLine(`${terminalPrompt.textContent} ${trimmed}`, "cmd");
    history.unshift(trimmed);
    historyIdx = -1;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    if (cmd === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }

    if (cmd === "help") {
      printLine("Built-in live commands:", "info");
      printLine("  ls, ls -la, cd, pwd, cat, mkdir, touch, rm, echo, clear", "out");
      printLine("  whoami, uname, date, alias, history, neofetch", "out");
      printLine("  pkg update | pkg upgrade | pkg install <name> | pkg list-installed", "out");
      printLine("  termux-info | termux-battery-status | termux-toast <msg>", "out");
      printLine("Tip: Any of the 153 A-Z commands can also be run directly!", "info");
      return;
    }

    if (cmd === "pwd") {
      printLine(cwd === "~" ? "/data/data/com.termux/files/home" : `/data/data/com.termux/files/home/${cwd.slice(2)}`);
      return;
    }

    if (cmd === "whoami") {
      printLine("u0_a189");
      return;
    }

    if (cmd === "uname") {
      printLine(args.includes("-a")
        ? "Linux localhost 5.15.123-android14 #1 SMP PREEMPT aarch64 Android"
        : "Linux");
      return;
    }

    if (cmd === "date") {
      printLine(new Date().toString());
      return;
    }

    if (cmd === "echo") {
      printLine(args.join(" ").replace(/^["']|["']$/g, ""));
      return;
    }

    if (cmd === "history") {
      history.slice().reverse().forEach((h, i) => printLine(`  ${i + 1}  ${h}`));
      return;
    }

    if (cmd === "alias") {
      if (!args.length) {
        Object.entries(aliases).forEach(([k, v]) => printLine(`alias ${k}='${v}'`));
      } else {
        const joined = args.join(" ");
        const eq = joined.indexOf("=");
        if (eq > 0) {
          const k = joined.slice(0, eq).trim();
          const v = joined.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
          aliases[k] = v;
          printLine(`Alias '${k}' added.`, "info");
        }
      }
      return;
    }

    if (cmd === "ls") {
      const dir = getDir(cwd);
      if (!dir) return;
      const entries = Object.entries(dir.children);
      if (args.includes("-la") || args.includes("-l") || args.includes("-a")) {
        printLine(`total ${entries.length * 4}`);
        entries.forEach(([name, node]) => {
          const perm = node.type === "dir" ? "drwxr-xr-x" : "-rw-r--r--";
          const size = node.type === "dir" ? 4096 : (node.content ? node.content.length : 0);
          printLine(`${perm}  1 u0_a189 u0_a189 ${String(size).padStart(5)} Dec 06 20:10 ${name}`);
        });
      } else {
        printLine(entries.map(([n, node]) => (node.type === "dir" ? `${n}/` : n)).join("  "));
      }
      return;
    }

    if (cmd === "cd") {
      const target = resolvePath(args[0]);
      if (getDir(target)) {
        cwd = target;
        updatePrompt();
      } else {
        printLine(`bash: cd: ${args[0]}: No such file or directory`, "err");
      }
      return;
    }

    if (cmd === "mkdir") {
      if (!args[0]) return printLine("mkdir: missing operand", "err");
      const dir = getDir(cwd);
      dir.children[args[0]] = { type: "dir", children: {} };
      return;
    }

    if (cmd === "touch") {
      if (!args[0]) return printLine("touch: missing file operand", "err");
      const dir = getDir(cwd);
      if (!dir.children[args[0]]) dir.children[args[0]] = { type: "file", content: "" };
      return;
    }

    if (cmd === "rm") {
      if (!args[0]) return printLine("rm: missing operand", "err");
      const target = args[args.length - 1];
      const dir = getDir(cwd);
      if (dir.children[target]) {
        delete dir.children[target];
      } else {
        printLine(`rm: cannot remove '${target}': No such file or directory`, "err");
      }
      return;
    }

    if (cmd === "cat") {
      if (!args[0]) return printLine("cat: missing file operand", "err");
      const dir = getDir(cwd);
      const file = dir.children[args[0]];
      if (!file) return printLine(`cat: ${args[0]}: No such file or directory`, "err");
      if (file.type === "dir") return printLine(`cat: ${args[0]}: Is a directory`, "err");
      printLine(file.content);
      return;
    }

    if (cmd === "pkg" || cmd === "apt") {
      const sub = args[0] || "help";
      if (sub === "update" || sub === "upgrade") {
        printLine("Testing the available mirrors...", "info");
        printLine("[*] (10) https://packages-cf.termux.dev/apt/termux-main: ok");
        printLine("Reading package lists... Done");
        printLine("All packages are up to date.", "info");
      } else if (sub === "install") {
        const pkgName = args[1] || "package";
        printLine(`Installing ${pkgName}...`, "info");
        printLine(`Unpacking ${pkgName} (1.0.0) ...`);
        printLine(`Setting up ${pkgName} ... Done.`, "info");
      } else if (sub === "list-installed") {
        printLine("bash/stable,now 5.2.26 aarch64 [installed]");
        printLine("git/stable,now 2.45.0 aarch64 [installed]");
        printLine("python/stable,now 3.11.9 aarch64 [installed]");
        printLine("termux-api/stable,now 0.59.1 all [installed]");
      } else {
        printLine("Usage: pkg [update|upgrade|install <pkg>|list-installed]");
      }
      return;
    }

    if (cmd === "termux-info") {
      printLine("Termux Variables:");
      printLine("TERMUX_VERSION=0.118.1");
      printLine("Packages CPU architecture: aarch64");
      printLine("Android version: 14");
      return;
    }

    if (cmd === "termux-battery-status") {
      printLine(JSON.stringify({ health: "GOOD", percentage: 87, plugged: "UNPLUGGED", status: "DISCHARGING", temperature: 31.4 }, null, 2));
      return;
    }

    if (cmd === "termux-toast") {
      printLine(`[Android Toast]: ${args.join(" ") || "Hello from Termux!"}`, "info");
      return;
    }

    if (cmd === "neofetch") {
      printLine("   .-.        u0_a189@localhost", "info");
      printLine("  (o o)       -----------------", "info");
      printLine("  | O \\       OS: Android 14 (Termux)", "out");
      printLine("   \\   \\      Kernel: 5.15.123-aarch64", "out");
      printLine("    `~~~'     Shell: bash 5.2.26", "out");
      printLine(`              Commands: ${COMMANDS.length} loaded`, "out");
      return;
    }

    // Fallback: check if command exists in the 153 A-Z commands
    const match = COMMANDS.find((c) => c.name.toLowerCase() === cmd.toLowerCase());
    if (match) {
      if (match.output) {
        printLine(match.output);
      } else {
        printLine(`[Simulated ${match.name}] ${match.description}`, "info");
      }
      return;
    }

    printLine(`bash: ${cmd}: command not found. Type 'help' for available commands.`, "err");
  }

  // Build A-Z filter bar
  const letters = [...new Set(COMMANDS.map((c) => c.letter))].sort();
  letters.forEach((l) => {
    const btn = document.createElement("button");
    btn.className = "alpha-btn";
    btn.dataset.letter = l;
    btn.textContent = l;
    alphaBar.appendChild(btn);
  });

  alphaBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".alpha-btn");
    if (!btn) return;
    alphaBar.querySelectorAll(".alpha-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeLetter = btn.dataset.letter;
    renderCommands();
  });

  function renderCommands() {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = COMMANDS.filter((c) => {
      const letterOk = activeLetter === "ALL" || c.letter === activeLetter;
      if (!letterOk) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.useCase.toLowerCase().includes(q) ||
        c.example.toLowerCase().includes(q)
      );
    });

    commandCount.textContent = `${filtered.length} / ${COMMANDS.length} Commands`;

    if (!filtered.length) {
      commandsGrid.innerHTML = `<div class="empty-state">No commands found matching "${escapeHtml(q)}".</div>`;
      return;
    }

    commandsGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="cmd-card">
        <div class="cmd-header">
          <span class="cmd-name">${escapeHtml(c.name)}</span>
          <span class="cmd-letter">${escapeHtml(c.letter)}</span>
        </div>
        <p class="cmd-desc">${escapeHtml(c.description || "Termux command.")}</p>
        ${c.useCase ? `<p class="cmd-use"><strong>Use:</strong> ${escapeHtml(c.useCase)}</p>` : ""}
        <pre class="cmd-code"><code>${escapeHtml(c.example)}</code></pre>
        <div class="cmd-actions">
          <button class="btn-run" data-run="${escapeHtml(c.example.split("\n")[0])}">▶ Run in Terminal</button>
          <button class="btn-copy" data-copy="${escapeHtml(c.example)}">Copy</button>
        </div>
      </article>`
      )
      .join("");
  }

  commandsGrid.addEventListener("click", (e) => {
    const runBtn = e.target.closest("[data-run]");
    if (runBtn) {
      const cmd = runBtn.dataset.run;
      runCommand(cmd);
      terminalInput.focus();
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      navigator.clipboard?.writeText(copyBtn.dataset.copy);
      const orig = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = orig), 1200);
    }
  });

  searchInput.addEventListener("input", renderCommands);

  terminalBody.addEventListener("click", () => terminalInput.focus());

  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = terminalInput.value;
      terminalInput.value = "";
      runCommand(val);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        historyIdx++;
        terminalInput.value = history[historyIdx];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        terminalInput.value = history[historyIdx];
      } else {
        historyIdx = -1;
        terminalInput.value = "";
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      terminalOutput.innerHTML = "";
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = terminalInput.value.trim();
      if (!val) return;
      const match = COMMANDS.find((c) => c.name.startsWith(val));
      if (match) terminalInput.value = match.name + " ";
    }
  });

  clearTermBtn.addEventListener("click", () => {
    terminalOutput.innerHTML = "";
    terminalInput.focus();
  });

  helpTermBtn.addEventListener("click", () => {
    runCommand("help");
    terminalInput.focus();
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      terminalInput.focus();
    });
  });

  document.querySelectorAll(".ek-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const ins = btn.dataset.insert;
      if (key === "CTRL_L") terminalOutput.innerHTML = "";
      else if (key === "UP") terminalInput.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
      else if (key === "DOWN") terminalInput.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      else if (key === "TAB") terminalInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      else if (ins) terminalInput.value += ins;
      terminalInput.focus();
    });
  });

  bootBanner();
  renderCommands();
})();
