import { refs } from './dom.js';
import { state, loadState } from './store.js';
import { render } from './render.js';
import {
  openItemModal,
  closeItemModal,
  syncTypeInputs,
  handleImageChange,
  saveItem,
  deleteItem,
  getItemById
} from './items.js';
import { openGroupModal, closeGroupModal, saveGroup, deleteGroup } from './groups.js';

function bindEvents() {
  refs.openGroupModalBtn.addEventListener('click', () => openGroupModal('create'));
  refs.editGroupBtn.addEventListener('click', () => openGroupModal('edit'));
  refs.saveGroupBtn.addEventListener('click', saveGroup);
  refs.cancelGroupBtn.addEventListener('click', closeGroupModal);
  refs.closeGroupModalBtn.addEventListener('click', closeGroupModal);
  refs.deleteGroupBtn.addEventListener('click', deleteGroup);

  refs.openItemModalBtn.addEventListener('click', () => openItemModal());
  refs.saveItemBtn.addEventListener('click', saveItem);
  refs.cancelItemBtn.addEventListener('click', closeItemModal);
  refs.closeItemModalBtn.addEventListener('click', closeItemModal);

  refs.itemType.addEventListener('change', syncTypeInputs);
  refs.itemImage.addEventListener('change', handleImageChange);

  refs.groupTabs.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-group-id]');
    if (!btn) return;
    state.activeGroupId = btn.dataset.groupId;
    state.editingItemId = null;
    render();
  });

  refs.itemsList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const itemId = btn.dataset.itemId;
    if (btn.dataset.action === 'edit') {
      const item = getItemById(itemId);
      if (item) openItemModal(item);
      return;
    }
    if (btn.dataset.action === 'delete') {
      deleteItem(itemId);
    }
  });

  refs.groupModal.addEventListener('click', (event) => {
    if (event.target === refs.groupModal) closeGroupModal();
  });

  refs.itemModal.addEventListener('click', (event) => {
    if (event.target === refs.itemModal) closeItemModal();
  });
}

async function init() {
  bindEvents();
  syncTypeInputs();
  await loadState();
  render();
}

init();
