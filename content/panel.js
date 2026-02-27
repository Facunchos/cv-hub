(() => {
  const cvHub = window.cvHub;
  if (!cvHub) return;

  cvHub.mountPanel = () => {
    const root = document.createElement('section');
    root.id = cvHub.ROOT_ID;
    root.innerHTML = `
      <div class="cvhub-header">
        <span class="cvhub-title">cv-hub</span>
        <button class="cvhub-btn" id="cvhub-toggle">Collapse</button>
      </div>
      <div class="cvhub-body">
        <div class="cvhub-tabs"></div>
        <div class="cvhub-items"></div>
      </div>
    `;

    (document.body || document.documentElement).appendChild(root);

    root.querySelector('#cvhub-toggle')?.addEventListener('click', () => {
      cvHub.state.collapsed = !cvHub.state.collapsed;
      root.classList.toggle('cvhub-collapsed', cvHub.state.collapsed);
      root.querySelector('#cvhub-toggle').textContent = cvHub.state.collapsed ? 'Expand' : 'Collapse';
    });
  };
})();
