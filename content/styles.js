(() => {
  const cvHub = window.cvHub;
  if (!cvHub) return;

  cvHub.ensureStyles = () => {
    if (document.getElementById(cvHub.STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = cvHub.STYLE_ID;
    style.textContent = `
      #${cvHub.ROOT_ID} {
        position: fixed;
        right: 12px;
        top: 80px;
        width: 260px;
        max-height: 70vh;
        z-index: 2147483647;
        background: rgba(15, 23, 42, 0.98);
        color: #f8fafc;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        overflow: hidden;
        border: 1px solid rgba(148, 163, 184, 0.3);
      }

      #${cvHub.ROOT_ID}.cvhub-collapsed .cvhub-body {
        display: none;
      }

      #${cvHub.ROOT_ID} .cvhub-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 10px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.28);
      }

      #${cvHub.ROOT_ID} .cvhub-title {
        font-size: 13px;
        font-weight: 700;
      }

      #${cvHub.ROOT_ID} .cvhub-btn {
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 6px;
        padding: 4px 8px;
        font-size: 11px;
        cursor: pointer;
      }

      #${cvHub.ROOT_ID} .cvhub-body {
        padding: 10px;
        display: grid;
        gap: 8px;
      }

      #${cvHub.ROOT_ID} .cvhub-tabs {
        display: flex;
        gap: 6px;
        overflow-x: auto;
      }

      #${cvHub.ROOT_ID} .cvhub-tab {
        border: none;
        border-radius: 999px;
        color: white;
        font-size: 11px;
        padding: 5px 9px;
        white-space: nowrap;
        opacity: 0.7;
        cursor: pointer;
      }

      #${cvHub.ROOT_ID} .cvhub-tab.active {
        opacity: 1;
        outline: 2px solid #f8fafc;
        outline-offset: 1px;
      }

      #${cvHub.ROOT_ID} .cvhub-items {
        display: grid;
        gap: 6px;
        max-height: 45vh;
        overflow-y: auto;
      }

      #${cvHub.ROOT_ID} .cvhub-bubble {
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        padding: 8px;
        cursor: grab;
        user-select: none;
      }

      #${cvHub.ROOT_ID} .cvhub-bubble:active {
        cursor: grabbing;
      }

      #${cvHub.ROOT_ID} .cvhub-bubble-name {
        font-size: 12px;
        font-weight: 700;
        margin-bottom: 4px;
      }

      #${cvHub.ROOT_ID} .cvhub-bubble-value {
        font-size: 11px;
        opacity: 0.92;
        word-break: break-word;
      }

      #${cvHub.ROOT_ID} .cvhub-bubble img {
        max-width: 100%;
        max-height: 90px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: #0f172a;
        object-fit: contain;
      }

      #${cvHub.ROOT_ID} .cvhub-empty {
        font-size: 11px;
        color: #cbd5e1;
      }
    `;

    (document.head || document.documentElement).appendChild(style);
  };
})();
