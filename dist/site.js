const serverAddress = document.getElementById('server-address');
const copyStatus = document.getElementById('copy-status');

document.getElementById('copy-address').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(serverAddress.textContent.trim());
    copyStatus.textContent = 'Address copied. Java port 25565 · Bedrock port 19132.';
  } catch {
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(serverAddress);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    copyStatus.textContent = 'Copy the highlighted address. Java port 25565 · Bedrock port 19132.';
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

if (['#credits', '#store-faq'].includes(window.location.hash)) {
  window.location.replace('/store/' + window.location.hash);
}
