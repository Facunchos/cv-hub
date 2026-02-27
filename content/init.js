(() => {
  const cvHub = window.cvHub;
  if (!cvHub || cvHub.isMounted) return;

  cvHub.ensureStyles?.();
  cvHub.mountPanel?.();
  cvHub.installDropBridge?.();
  cvHub.fetchState?.();
  cvHub.isMounted = true;

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local' || !changes.cvHubState) return;
    cvHub.state.data = changes.cvHubState.newValue || { groups: [] };
    if (!cvHub.state.data.groups.some((group) => group.id === cvHub.state.activeGroupId)) {
      cvHub.state.activeGroupId = cvHub.state.data.groups[0]?.id || null;
    }
    cvHub.render?.();
  });
})();
