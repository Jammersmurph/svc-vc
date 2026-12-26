for (const block of document.querySelectorAll('pre')) {
  const button = document.createElement('button');
  button.textContent = 'Copy';
  const commands = block.textContent;
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(commands); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select text'; }
    setTimeout(() => button.textContent = 'Copy', 2000);
  };
  block.append(button);
}
