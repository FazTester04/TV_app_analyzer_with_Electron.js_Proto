const logEl = document.getElementById('console');
const flowLabel = document.getElementById('flowPath');
let currentFlow = null;
function appendLog(text) {
  logEl.textContent += text + "\n";
  logEl.scrollTop = logEl.scrollHeight;
}
document.getElementById('btnStartServer').addEventListener('click', async () => {
  const r = await window.electronAPI.startServer();
  appendLog(`[UI] start-server -> ${JSON.stringify(r)}`);
});
document.getElementById('btnStopServer').addEventListener('click', async () => {
  const r = await window.electronAPI.stopServer();
  appendLog(`[UI] stop-server -> ${JSON.stringify(r)}`);
});
document.getElementById('btnChooseFlow').addEventListener('click', async () => {
  const p = await window.electronAPI.chooseFlow();
  if (p) { currentFlow = p; flowLabel.textContent = p; appendLog(`[UI] Selected flow: ${p}`); }
});
document.getElementById('btnRun').addEventListener('click', async () => {
  if (!currentFlow) { appendLog('[UI] No flow selected'); return; }
  const r = await window.electronAPI.runTests(currentFlow);
  appendLog(`[UI] run-tests -> ${JSON.stringify(r)}`);
});
document.getElementById('btnGenerate').addEventListener('click', async () => {
  appendLog('[UI] Running analyzer and report generator...');
  const res = await window.electronAPI.generateReport();
  appendLog(`[UI] report -> ${JSON.stringify(res)}`);
  if (res && res.images) {
    document.getElementById('imgBar').src = res.images.bar + '?' + Date.now();
    document.getElementById('imgPie').src = res.images.pie + '?' + Date.now();
  }
});
document.getElementById('btnOpenChart').addEventListener('click', async () => {
  const bar = document.getElementById('imgBar').src;
  if (!bar) { appendLog('[UI] No chart available'); return; }
  await window.electronAPI.openFile(bar.split('?')[0]);
});
window.electronAPI.onLog((msg) => {
  const src = msg.source || 'proc';
  appendLog(`[${src}] ${msg.text}`);
});
window.electronAPI.onProcExit((info) => {
  appendLog(`[PROC EXIT] ${JSON.stringify(info)}`);
});
