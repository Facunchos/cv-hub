import { state, activeGroup } from './store.js';
import { refs } from './dom.js';

export function renderGroupTabs() {
  refs.groupTabs.innerHTML = '';

  state.data.groups.forEach((group) => {
    const btn = document.createElement('button');
    btn.className = `group-chip ${group.id === state.activeGroupId ? 'active' : ''}`;
    btn.textContent = group.name;
    btn.style.background = group.color;
    btn.dataset.groupId = group.id;
    refs.groupTabs.appendChild(btn);
  });
}

export function renderItems() {
  const group = activeGroup();
  refs.itemsList.innerHTML = '';
  refs.itemsTitle.textContent = group ? `${group.name} items` : 'Items';

  if (!group || group.items.length === 0) {
    const li = document.createElement('li');
    li.className = 'item-row';
    li.textContent = 'No items yet.';
    refs.itemsList.appendChild(li);
    return;
  }

  group.items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'item-row';

    const meta = document.createElement('div');
    meta.className = 'item-meta';

    const name = document.createElement('span');
    name.className = 'item-name';
    name.textContent = item.name;

    const type = document.createElement('span');
    type.className = 'item-type';
    type.textContent = item.type;

    meta.append(name, type);

    const value = document.createElement('div');
    value.className = 'item-value';
    value.textContent = item.type === 'img' ? item.fileName || 'Image' : item.value;

    li.append(meta, value);

    if (item.type === 'img') {
      const img = document.createElement('img');
      img.className = 'item-preview';
      img.src = item.value;
      img.alt = item.name;
      li.appendChild(img);
    }

    const actions = document.createElement('div');
    actions.className = 'row-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.textContent = 'Edit';
    editBtn.dataset.action = 'edit';
    editBtn.dataset.itemId = item.id;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn danger';
    deleteBtn.textContent = 'Delete';
    deleteBtn.dataset.action = 'delete';
    deleteBtn.dataset.itemId = item.id;

    actions.append(editBtn, deleteBtn);
    li.appendChild(actions);

    refs.itemsList.appendChild(li);
  });
}

export function render() {
  renderGroupTabs();
  renderItems();
  refs.deleteGroupBtn.disabled = state.data.groups.length <= 1;
  refs.editGroupBtn.disabled = !activeGroup();
  refs.openItemModalBtn.disabled = !activeGroup();
}
