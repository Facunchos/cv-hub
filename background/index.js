import { DEFAULT_GROUP_COLOR, defaultState, getState, setState } from './state.js';

chrome.runtime.onInstalled.addListener(async () => {
  await getState();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    const state = await getState();

    switch (message?.type) {
      case 'cvhub:getState': {
        sendResponse({ ok: true, state });
        break;
      }

      case 'cvhub:createGroup': {
        const group = {
          id: crypto.randomUUID(),
          name: message.payload?.name?.trim() || 'New Group',
          color: message.payload?.color || DEFAULT_GROUP_COLOR,
          items: []
        };
        const nextState = { ...state, groups: [...state.groups, group] };
        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      case 'cvhub:updateGroup': {
        const { id, name, color } = message.payload || {};
        const nextState = {
          ...state,
          groups: state.groups.map((group) => (
            group.id === id
              ? {
                ...group,
                name: typeof name === 'string' ? name.trim() || group.name : group.name,
                color: typeof color === 'string' ? color : group.color
              }
              : group
          ))
        };
        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      case 'cvhub:deleteGroup': {
        const { id } = message.payload || {};
        const filtered = state.groups.filter((group) => group.id !== id);
        const nextState = {
          ...state,
          groups: filtered.length > 0 ? filtered : defaultState().groups
        };
        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      case 'cvhub:createItem': {
        const { groupId, item } = message.payload || {};
        if (!groupId || !item) {
          sendResponse({ ok: false, error: 'Invalid payload' });
          return;
        }

        const normalizedItem = {
          id: crypto.randomUUID(),
          type: item.type === 'img' ? 'img' : 'text',
          name: String(item.name || '').trim() || 'Untitled',
          value: String(item.value || ''),
          fileName: item.fileName ? String(item.fileName) : undefined
        };

        const nextState = {
          ...state,
          groups: state.groups.map((group) => (
            group.id === groupId
              ? { ...group, items: [...group.items, normalizedItem] }
              : group
          ))
        };

        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      case 'cvhub:updateItem': {
        const { groupId, itemId, patch } = message.payload || {};
        if (!groupId || !itemId || !patch) {
          sendResponse({ ok: false, error: 'Invalid payload' });
          return;
        }

        const nextState = {
          ...state,
          groups: state.groups.map((group) => {
            if (group.id !== groupId) return group;
            return {
              ...group,
              items: group.items.map((item) => (
                item.id === itemId
                  ? {
                    ...item,
                    ...(patch.type ? { type: patch.type === 'img' ? 'img' : 'text' } : {}),
                    ...(patch.name !== undefined ? { name: String(patch.name).trim() || item.name } : {}),
                    ...(patch.value !== undefined ? { value: String(patch.value) } : {}),
                    ...(patch.fileName !== undefined ? { fileName: String(patch.fileName) } : {})
                  }
                  : item
              ))
            };
          })
        };

        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      case 'cvhub:deleteItem': {
        const { groupId, itemId } = message.payload || {};
        if (!groupId || !itemId) {
          sendResponse({ ok: false, error: 'Invalid payload' });
          return;
        }

        const nextState = {
          ...state,
          groups: state.groups.map((group) => (
            group.id === groupId
              ? { ...group, items: group.items.filter((item) => item.id !== itemId) }
              : group
          ))
        };

        await setState(nextState);
        sendResponse({ ok: true, state: nextState });
        break;
      }

      default:
        sendResponse({ ok: false, error: 'Unknown message type' });
    }
  })().catch((error) => {
    sendResponse({ ok: false, error: error.message || 'Unexpected error' });
  });

  return true;
});
