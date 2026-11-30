// Captura uma página como num celular (390x844, densidade 3, toque), pelo protocolo de depuração do Chrome.
// O Chrome sem interface não desce abaixo de uns 500 px de largura; com a emulação, desce.
// Uso: node tools/print-celular.js <url> <saida.png> [altura-total]
//   altura-total: se passar um número, captura a página até essa altura em px CSS (rolagem).
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");

const [url, saida, alturaTotal] = process.argv.slice(2);
if (!url || !saida) { console.error("uso: node tools/print-celular.js <url> <saida.png> [altura]"); process.exit(1); }
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const porta = 9300 + Math.floor(Math.random() * 500);
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "cel-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${porta}`,
  `--user-data-dir=${perfil}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });

const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let alvo;
  for (let i = 0; i < 50 && !alvo; i++) {
    try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(t => t.type === "page"); }
    catch { await espera(200); }
  }
  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener("open", r, { once: true }));
  let id = 0; const pend = new Map();
  ws.addEventListener("message", ev => { const m = JSON.parse(ev.data); if (pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); }
    if (m.method === "Runtime.exceptionThrown") console.log("ERRO JS:", m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") console.log("console.error:", m.params.args.map(a => a.value ?? a.description).join(" ")); });
  const cmd = (method, params = {}) => new Promise(r => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const h = alturaTotal ? +alturaTotal : 844;
  await cmd("Emulation.setDeviceMetricsOverride", { width: 390, height: h, deviceScaleFactor: 3, mobile: true });
  await cmd("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await cmd("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  await cmd("Page.enable");
  await cmd("Runtime.enable");
  await cmd("Page.navigate", { url });
  await espera(4000);
  if (process.env.EVAL) { const r = await cmd("Runtime.evaluate", { expression: process.env.EVAL, returnByValue: true }); console.log("EVAL:", JSON.stringify(r.result.value ?? r.result.description)); }
  const shot = await cmd("Page.captureScreenshot", { format: "png", captureBeyondViewport: !!alturaTotal });
  fs.writeFileSync(saida, Buffer.from(shot.data, "base64"));
  console.log("ok", saida);
  ws.close(); chrome.kill();
  setTimeout(() => { try { fs.rmSync(perfil, { recursive: true, force: true }); } catch {} process.exit(0); }, 500);
})().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
