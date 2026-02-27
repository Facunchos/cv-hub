export const state = {
  data: { groups: [] },
  activeGroupId: null,
  editingItemId: null,
  groupModalMode: 'create'
};

export function activeGroup() {
  return state.data.groups.find((group) => group.id === state.activeGroupId) || null;
}

export async function send(type, payload = {}) {
  return chrome.runtime.sendMessage({ type, payload });
}

export async function loadState() {
  const response = await send('cvhub:getState');
  if (!response?.ok) return null;

  state.data = response.state;
  if (!state.activeGroupId || !state.data.groups.some((group) => group.id === state.activeGroupId)) {
    state.activeGroupId = state.data.groups[0]?.id || null;
  }
  return state;
}
