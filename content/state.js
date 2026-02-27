(() => {
  const cvHub = window.cvHub || (window.cvHub = {});

  cvHub.ROOT_ID = 'cvhub-root-panel';
  cvHub.STYLE_ID = 'cvhub-style';
  cvHub.state = cvHub.state || {
    data: { groups: [] },
    activeGroupId: null,
    collapsed: false
  };
  cvHub.isMounted = Boolean(document.getElementById(cvHub.ROOT_ID));

  cvHub.fetchState = async () => {
    const response = await chrome.runtime.sendMessage({ type: 'cvhub:getState' });
    if (!response?.ok) return;

    cvHub.state.data = response.state;
    if (!cvHub.state.activeGroupId || !cvHub.state.data.groups.some((group) => group.id === cvHub.state.activeGroupId)) {
      cvHub.state.activeGroupId = cvHub.state.data.groups[0]?.id || null;
    }
    if (typeof cvHub.render === 'function') cvHub.render();
  };
})();
