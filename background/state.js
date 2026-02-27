export const DEFAULT_GROUP_COLOR = '#2563eb';

export const defaultState = () => ({
  groups: [
    {
      id: crypto.randomUUID(),
      name: 'Default',
      color: DEFAULT_GROUP_COLOR,
      items: []
    }
  ]
});

export async function getState() {
  const data = await chrome.storage.local.get('cvHubState');
  if (!data.cvHubState || !Array.isArray(data.cvHubState.groups) || data.cvHubState.groups.length === 0) {
    const initial = defaultState();
    await chrome.storage.local.set({ cvHubState: initial });
    return initial;
  }
  return data.cvHubState;
}

export async function setState(nextState) {
  await chrome.storage.local.set({ cvHubState: nextState });
  return nextState;
}
