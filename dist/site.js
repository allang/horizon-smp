const serverAddress = document.getElementById('server-address');
const copyStatus = document.getElementById('copy-status');

document.getElementById('copy-address').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(serverAddress.textContent.trim());
    copyStatus.textContent = 'Address copied. Paste it into Multiplayer → Direct Connection.';
  } catch {
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(serverAddress);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    copyStatus.textContent = 'Copy the highlighted address, then paste it into Direct Connection.';
  }
});

const commandGuide = document.getElementById('commands');
function revealCommandGuide() {
  if (window.location.hash === '#commands') commandGuide.open = true;
}
window.addEventListener('hashchange', revealCommandGuide);
document.querySelectorAll('a[href="#commands"]').forEach(link => {
  link.addEventListener('click', () => { commandGuide.open = true; });
});
revealCommandGuide();
