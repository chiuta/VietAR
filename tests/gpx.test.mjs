// VietAR — export GPX al jurnalului: waypointuri doar pentru observații cu locație validă, XML escapat, 8 limbi. Rulare: node tests/gpx.test.mjs
import fs from "node:fs";
import {launch, check, summary, INDEX} from "./_lib.mjs";
const {browser, page, st} = await launch({hash: "#vietar-test"});
await page.waitForTimeout(1500);
const ev = (fn, a) => page.evaluate(fn, a);
const g = await ev(() => __vt.buildGpx([
  {t: 1700000000000, ro: "Ciuperca <x>", sci: "A & B", kind: "Ciupercă", note: 'nota "q"', loc: {lat: 45.1, lon: 25.2}},
  {t: 1700000000000, ro: "fără loc", sci: "X", loc: null},
  {t: 1700000000000, ro: "loc invalid", sci: "Y", loc: {lat: 99, lon: 10}},
  {t: 1700000000000, ro: "NaN", sci: "Z", loc: {lat: NaN, lon: 10}}]));
check("doar o observație cu locație validă", g.n === 1, g.n);
check("XML escapat (& < \")", /A &amp; B/.test(g.xml) && /Ciuperca &lt;x&gt;/.test(g.xml) && /nota &quot;q&quot;/.test(g.xml), g.xml);
check("coordonate cu 6 zecimale", /lat="45\.100000" lon="25\.200000"/.test(g.xml));
await ev(() => __vt.jPut({t: Date.now(), ro: "Vrabie", sci: "Passer domesticus", kind: "Pasăre", score: 0.5, engine: "local", loc: {lat: 44.4, lon: 26.1}, thumb: ""}));
await page.reload(); await page.waitForTimeout(1500);
await page.click('[data-tab="jurnal"]').catch(() => {});
const [d] = await Promise.all([page.waitForEvent("download", {timeout: 8000}).catch(() => null), page.evaluate(() => document.getElementById("btnExportGpx").click())]);
check("butonul GPX descarcă un fișier .gpx", !!d && /\.gpx$/.test(d.suggestedFilename()), d && d.suggestedFilename());
if (d) check("GPX descărcat conține waypointul", /<wpt lat="44\.400000" lon="26\.100000">/.test(fs.readFileSync(await d.path(), "utf8")));
const html = fs.readFileSync(INDEX, "utf8");
check("j.gpx și j.gpx_ok în toate cele 8 limbi", (html.match(/"j\.gpx":"/g) || []).length === 8 && (html.match(/"j\.gpx_ok":"/g) || []).length === 8);
check("fără erori JS", st.errs.length === 0, st.errs);
await browser.close(); summary();
