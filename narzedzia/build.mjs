// Składa grę w jeden plik HTML: node narzedzia/build.mjs [ścieżka wyniku]
import { build } from "esbuild"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), R = (...p) => path.join(root, ...p), cz = (...p) => fs.readFileSync(R(...p), "utf8");
const wynik = process.argv[2] ? path.resolve(process.argv[2]) : R("..", "SAM w DOMu.html");
const kod = (await build({ entryPoints: [R("src/js/main.js")], bundle: true, format: "esm", write: false, charset: "utf8", target: "es2022", legalComments: "none" })).outputFiles[0].text;
const atlas = JSON.parse(cz("src/grafika/atlas.json")), b64 = (n) => `data:image/webp;base64,${fs.readFileSync(R("src/grafika", n + ".webp")).toString("base64")}`;
// tylko grafiki użyte w kodzie (także składane, np. "kartka" + numer)
const skladane = /^(kartka[1-6]|nr[1-6]|wejscie[A-F]|ptaszek[12]|slad[1-3]|portret[12]|plan(Piwnica|Parter|Pietro|Poddasze))$/; const uzyte = Object.keys(atlas).filter((n) => skladane.test(n) || kod.includes(`"${n}"`) || new RegExp(`%${n} `).test(kod));
const tla = { kreskaNieb: 1, kreskaCzerw: 1, falaZielona: 1, bazgrol: 1, falaCzerwona: 1, linia1: 1, tasma: 1, gwiazdki: 1 };
const css = cz("src/style.css") + `\nu.nieb { background-image:url(${b64("kreskaNieb")}); } u.czerw { background-image:url(${b64("kreskaCzerw")}); } .podkr-n { background-image:url(${b64("kreskaNieb")}); } .podkr-c { background-image:url(${b64("bazgrol")}); } .podkr-c.do-gory { background-image:url(${b64("falaCzerwona")}); } .podkr-z { background-image:url(${b64("falaZielona")}); }\n.linia { background-image:url(${b64("linia1")}); } .okno-tasma { background-image:url(${b64("tasma")}); } #niebo .kropki { background-image:url(${b64("gwiazdki")}); }\n`;
const F = [["Purple Purse", "purple-purse", 400, "normal"], ["Lora", "lora", 400, "normal"], ["Lora", "lora", 700, "normal"], ["Lora", "lora", 400, "italic"], ["La Belle Aurore", "la-belle-aurore", 400, "normal"]];
const fonty = F.flatMap(([rodz, pk, w, st]) => [["latin", "U+0000-00FF,U+0131,U+2000-206F,U+20AC,U+2122,U+2212"], ["latin-ext", "U+0100-02BA,U+1E00-1E9F,U+20A0-20AB"]].map(([z, u]) => `@font-face{font-family:"${rodz}";font-weight:${w};font-style:${st};font-display:swap;unicode-range:${u};src:url(data:font/woff2;base64,${fs.readFileSync(R("node_modules/@fontsource", pk, "files", `${pk}-${z}-${w}-${st}.woff2`)).toString("base64")}) format("woff2")}`)).join("\n");
const poz = Object.fromEntries(uzyte.map((n) => { const { kb, ...a } = atlas[n]; return [n, a]; }));
const dane = `globalThis.__ATLAS__=${JSON.stringify(poz)};globalThis.__GRAFIKA__=${JSON.stringify(Object.fromEntries(uzyte.map((n) => [n, b64(n)])))};`;
let html = cz("src/index.html"); for (const [k, v] of [["/*FONTY*/", fonty], ["/*STYL*/", css], ["/*DANE*/", dane], ["/*KOD*/", kod.replace(/<\/script/g, "<\\/script")]]) html = html.replace(k, () => v);
fs.mkdirSync(path.dirname(wynik), { recursive: true }); fs.writeFileSync(wynik, html); void tla;
console.log(`${path.basename(wynik)}: ${(fs.statSync(wynik).size / 1024 / 1024).toFixed(2)} MB, grafik ${uzyte.length} z ${Object.keys(atlas).length}, danych URI ${(html.match(/data:(image|font)/g) || []).length}`); console.log("nieużyte:", Object.keys(atlas).filter((n) => !uzyte.includes(n) && !tla[n]).join(", "));
