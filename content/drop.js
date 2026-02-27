(() => {
  const cvHub = window.cvHub;
  if (!cvHub) return;

  // Walks up the DOM from the drop target to find an editable field.
  function resolveField(target) {
    let el = target;
    while (el && el !== document.body) {
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)
      ) {
        return el;
      }
      el = el.parentElement;
    }
    return null;
  }

  // Writes a text value into a field. Uses the native setter so React
  // controlled inputs pick up the change correctly.
  function writeToField(field, value) {
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      const proto = field instanceof HTMLInputElement
        ? HTMLInputElement.prototype
        : HTMLTextAreaElement.prototype;
      const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
      if (nativeSetter) {
        nativeSetter.call(field, value);
      } else {
        field.value = value;
      }
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }

    if (field instanceof HTMLElement && field.isContentEditable) {
      field.focus();
      document.execCommand('insertText', false, value);
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  cvHub.installDropBridge = () => {
    // Allow drop on any element when the payload is from cv-hub.
    document.addEventListener('dragover', (event) => {
      if (!event.dataTransfer?.types?.includes('application/x-cvhub-item')) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    }, true);

    document.addEventListener('drop', (event) => {
      const raw = event.dataTransfer?.getData('application/x-cvhub-item');
      if (!raw) return;

      let item;
      try { item = JSON.parse(raw); } catch { return; }

      const field = resolveField(event.target);
      if (!field) return;

      event.preventDefault();
      event.stopPropagation();

      writeToField(field, item.value || '');
    }, true);
  };
})();
