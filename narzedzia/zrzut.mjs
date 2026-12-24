// Zrzut dowolnej strony z dysku: node narzedzia/zrzut.mjs <plik.html> <wynik.png> [szer] [wys] [dpr]
import { chromium } from "playwright"; import fs from "node:fs"; import { pathToFileURL } from "node:url"; import path from "node:path";
const [, , plik, out, w = 1200, h = 900, dpr = 1] = process.argv; const exe = process.env.LOCALAPPDATA + "/ms-playwright/chromium-1248/chrome-win64/chrome.exe";
const b = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined, args: ["--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr }); p.on("console", (m) => console.log("[strona]", m.text())); p.on("pageerror", (e) => console.log("[BŁĄD]", e.message));
await p.goto(pathToFileURL(path.resolve(plik)).href); await p.waitForTimeout(900); await p.screenshot({ path: out, fullPage: true }); await b.close();
