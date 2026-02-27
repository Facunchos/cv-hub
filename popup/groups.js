import { state, activeGroup, send, loadState } from './store.js';
import { refs } from './dom.js';
import { render } from './render.js';

export function openGroupModal(mode) {
  state.groupModalMode = mode;
  const group = activeGroup();

  if (mode === 'edit' && group) {
    refs.groupModalTitle.textContent = 'Edit Group';
    refs.groupModalName.value = group.name;
    refs.groupModalColor.value = group.color;
  } else {
    refs.groupModalTitle.textContent = 'New Group';
    refs.groupModalName.value = '';
    refs.groupModalColor.value = '#2563eb';
  }

  refs.groupModal.classList.remove('hidden');
}

export function closeGroupModal() {
  refs.groupModal.classList.add('hidden');
}

export async function saveGroup() {
  const name = refs.groupModalName.value.trim();
  if (!name) {
    alert('Group name is required.');
    return;
  }

  if (state.groupModalMode === 'edit') {
    const group = activeGroup();
    if (!group) return;
    await send('cvhub:updateGroup', {
      id: group.id,
      name,
      color: refs.groupModalColor.value
    });
  } else {
    await send('cvhub:createGroup', {
      name,
      color: refs.groupModalColor.value
    });
  }

  await loadState();
  render();
  closeGroupModal();
}

export async function deleteGroup() {
  const group = activeGroup();
  if (!group || state.data.groups.length <= 1) return;
  const confirmed = window.confirm(`Delete group "${group.name}" and all its items?`);
  if (!confirmed) return;

  await send('cvhub:deleteGroup', { id: group.id });
  await loadState();
  render();
}
