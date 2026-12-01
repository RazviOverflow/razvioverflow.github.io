---
title: "Huntress CTF 2025: Solving All Malware Challenges"
description: "Full video walkthrough solving every malware analysis challenge from Huntress CTF 2025 (86th / 6,869 teams, 96.9% solved) covering ClickFix PowerShell traps, REMCOS, obfuscated PHP C2, AutoIt overlays, NetSupport, and a .NET Telestealer dropper."
date: 2025-11-01
image: "/images/trophies/huntress-ctf-2025.webp"
categories: ["ctf", "malware analysis", "reverse engineering"]
tags: ["ctf", "writeup", "huntress", "malware analysis", "reverse engineering", "powershell", "dotnet"]
series: "ctfwriteups"
legacySlug: "ctfwriteups/huntress-ctf-2025"
order: 0
isIndex: false
featured: true
---

A full walkthrough video solving **all 8 malware challenges** from **Huntress CTF 2025**, where team **ISwearIGoogledIt** finished **86th out of 6,869 teams (Top 1.25% · 9,791 players)** with **63/65 challenges solved (96.9%)**.

We solve each sample using mostly free and online tools such as **ANY.RUN**, **TIO.run**, and **CyberChef**, combined with hands-on reversing skills. The walkthrough covers social-engineering ClickFix PowerShell traps, packed PE samples, obfuscated PHP/C2 scripts, AutoIt overlays, and a full .NET dropper.

- **YouTube Walkthrough:** [Solving Malware Challenges | Huntress CTF 2025](https://www.youtube.com/watch?v=xYrpUQj44FU)
- **GitHub Repository:** [RazviOverflow/ctfs (HuntressCTF_2025)](https://github.com/RazviOverflow/ctfs/tree/main/2025/HuntressCTF_2025)
- **Verified Completion Certificate:** [ctf.huntress.com/completion/180ccc22f65b6d60](https://ctf.huntress.com/completion/180ccc22f65b6d60)

<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/xYrpUQj44FU"
    title="Solving Malware Challenges | Huntress CTF 2025"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
  ></iframe>
</div>

## Malware Challenges Covered

### 00:37 · Verify You Are Human
ClickFix social-engineering PowerShell lure → nested scripts → fake PDF ZIP archive → `output.py` decodes a large base64 payload and custom XOR decryption → shellcode disassembly reveals the flag.

### 06:00 · Spaghetti
Obfuscated MZ hexdump embedded inside PowerShell; reconstructing the PE payload (**REMCOS**) and extracting flags via string inspection and script execution flow analysis.

### 11:36 · For Greatness
Heavily obfuscated PHP featuring inline `goto` spaghetti and layered base64/zlib payloads resolving into a C2 panel, with the flag hidden inside an email address.

### 15:58 · Sandy
Packed PE binary carrying an **AutoIt** script in its overlay; extracting and concatenating base64 fragments reveals a PowerShell payload (`Invoke-Expression` → `Write-Host` trick) yielding the cleartext flag.

### 19:30 · NetSupport
Massive PowerShell dropper; sandbox execution traces reveal the creation and download of `CLIENTE32.ini`, which holds the flag.

### 22:16 · Lizard
Attachment-less remote PowerShell via `irm` + `iex`; raw deflate inflation and multi-stage chained scripts reconstruct the flag by concatenating variables.

### 28:25 · My Hawaii Vacation
Booking.com-themed IP lures delivering a PE that customizes via form input, enumerates `C:\Users\`, steals SIDs, and archives user data with 7z. Using sandbox traces and indexed results, we locate the uploaded `.log` and `.zip`, recover the SID bytes, decode the archive password, and extract the flag.

### 37:16 · Telestealer (Original Binary)
Long JavaScript loader building base64 → PowerShell → AES/base64 chain → dumping the embedded PE without executing it → reversing the **.NET** binary in **dnSpy** to uncover the Telegram bot reference and capture the flag.

## Certificate of Participation

![Huntress CTF 2025 Certificate (86/6,869 teams, 63/65 challenges solved)](/images/trophies/huntress-ctf-2025.webp)
