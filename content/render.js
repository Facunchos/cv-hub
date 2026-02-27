(() => {
  const cvHub = window.cvHub;
  if (!cvHub) return;

  function createBubble(item, group) {
    const bubble = document.createElement('div');
    bubble.className = 'cvhub-bubble';
    bubble.draggable = true;
    bubble.style.background = `${group.color}CC`;

    const title = document.createElement('div');
    title.className = 'cvhub-bubble-name';
    title.textContent = item.name;

    const value = document.createElement('div');
    value.className = 'cvhub-bubble-value';

    if (item.type === 'img') {
      const img = document.createElement('img');
      img.src = item.value;
      img.alt = item.name;
      value.appendChild(img);
    } else {
      value.textContent = item.value;
    }

    bubble.append(title, value);

    bubble.addEventListener('dragstart', (event) => {
      event.dataTransfer.effectAllowed = 'copy';
      event.dataTransfer.setData('application/x-cvhub-item', JSON.stringify(item));
      event.dataTransfer.setData('text/plain', item.value || '');
    });

    return bubble;
  }

  cvHub.render = () => {
    const root = document.getElementById(cvHub.ROOT_ID);
    if (!root) return;

    root.classList.toggle('cvhub-collapsed', cvHub.state.collapsed);

    const tabsWrap = root.querySelector('.cvhub-tabs');
    const itemsWrap = root.querySelector('.cvhub-items');

    tabsWrap.innerHTML = '';
    itemsWrap.innerHTML = '';

    for (const group of cvHub.state.data.groups) {
      const tab = document.createElement('button');
      tab.className = `cvhub-tab ${group.id === cvHub.state.activeGroupId ? 'active' : ''}`;
      tab.textContent = group.name;
      tab.style.background = group.color;
      tab.addEventListener('click', () => {
        cvHub.state.activeGroupId = group.id;
        cvHub.render();
      });
      tabsWrap.appendChild(tab);
    }

    const activeGroup = cvHub.state.data.groups.find((group) => group.id === cvHub.state.activeGroupId);
    const items = activeGroup?.items || [];

    if (!activeGroup || items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cvhub-empty';
      empty.textContent = 'No items in this group yet.';
      itemsWrap.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      itemsWrap.appendChild(createBubble(item, activeGroup));
    });
  };
})();
