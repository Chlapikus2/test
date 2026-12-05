const tabList = document.querySelector('.view-tabs');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
const plan = document.querySelector('#flange-plan');

function renderPlan() {
  if (!panels[1].hidden) window.drawFlangePlan(plan);
}

function selectView(nextTab, moveFocus = false) {
  tabs.forEach((tab, index) => {
    const active = tab === nextTab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
  if (moveFocus) nextTab.focus();
  renderPlan();
}

if (typeof window.drawFlangePlan === 'function') {
  panels.forEach((panel, index) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
  });

  tabs.forEach((tab) => tab.addEventListener('click', () => selectView(tab)));
  tabList.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(event.target);
    const last = tabs.length - 1;
    const indexByKey = {
      ArrowLeft: current === 0 ? last : current - 1,
      ArrowRight: current === last ? 0 : current + 1,
      Home: 0,
      End: last,
    };
    const next = indexByKey[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    selectView(tabs[next], true);
  });

  new ResizeObserver(renderPlan).observe(document.querySelector('.viewer-stage'));
  tabList.hidden = false;
}
