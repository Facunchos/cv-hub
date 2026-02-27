import { state, activeGroup, send, loadState } from './store.js';
import { refs } from './dom.js';
import { render } from './render.js';

let pendingImageData = null;
let pendingImageName = null;

export function syncTypeInputs() {
  const isImage = refs.itemType.value === 'img';
  refs.textValueWrap.classList.toggle('hidden', isImage);
  refs.imgValueWrap.classList.toggle('hidden', !isImage);
}

export function resetItemForm() {
  state.editingItemId = null;
  refs.itemModalTitle.textContent = 'Add new item';
  refs.itemType.value = 'text';
  refs.itemName.value = '';
  refs.itemValue.value = '';
  refs.itemImage.value = '';
  refs.imgHint.textContent = 'No image selected';
  pendingImageData = null;
  pendingImageName = null;
  syncTypeInputs();
}

export function openItemModal(item = null) {
  refs.itemModal.classList.remove('hidden');

  if (!item || !item.id) {
    resetItemForm();
    state.editingItemId = null;
    refs.itemModalTitle.textContent = 'Add new item';
    return;
  }

  state.editingItemId = item.id;
  refs.itemModalTitle.textContent = 'Edit item';
  refs.itemType.value = item.type;
  refs.itemName.value = item.name;

  if (item.type === 'img') {
    pendingImageData = item.value;
    pendingImageName = item.fileName || item.name;
    refs.imgHint.textContent = pendingImageName ? `Selected: ${pendingImageName}` : 'Image loaded';
    refs.itemImage.value = '';
  } else {
    refs.itemValue.value = item.value;
    pendingImageData = null;
    pendingImageName = null;
    refs.imgHint.textContent = 'No image selected';
  }

  syncTypeInputs();
}

export function closeItemModal() {
  refs.itemModal.classList.add('hidden');
  resetItemForm();
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export async function handleImageChange(event) {
  const file = event.target.files?.[0];
  if (!file) {
    pendingImageData = null;
    pendingImageName = null;
    refs.imgHint.textContent = 'No image selected';
    return;
  }

  pendingImageData = await fileToDataUrl(file);
  pendingImageName = file.name;
  refs.imgHint.textContent = `Selected: ${file.name}`;
}

export async function saveItem() {
  const group = activeGroup();
  if (!group) return;

  const type = refs.itemType.value;
  const name = refs.itemName.value.trim();
  if (!name) {
    alert('Name is required.');
    return;
  }

  let value = '';
  let fileName = undefined;

  if (type === 'img') {
    value = pendingImageData || '';
    fileName = pendingImageName || undefined;
    if (!value) {
      alert('Please choose an image.');
      return;
    }
  } else {
    value = refs.itemValue.value;
    if (!value.trim()) {
      alert('Description/value is required for text items.');
      return;
    }
  }

  if (!state.editingItemId) {
    await send('cvhub:createItem', {
      groupId: group.id,
      item: { type, name, value, ...(fileName ? { fileName } : {}) }
    });
  } else {
    await send('cvhub:updateItem', {
      groupId: group.id,
      itemId: state.editingItemId,
      patch: { type, name, value, ...(fileName ? { fileName } : {}) }
    });
  }

  await loadState();
  render();
  closeItemModal();
}

export async function deleteItem(itemId) {
  const group = activeGroup();
  if (!group || !itemId) return;
  await send('cvhub:deleteItem', { groupId: group.id, itemId });
  await loadState();
  render();
}

export function getItemById(itemId) {
  const group = activeGroup();
  if (!group || !itemId) return null;
  return group.items.find((item) => item.id === itemId) || null;
}
