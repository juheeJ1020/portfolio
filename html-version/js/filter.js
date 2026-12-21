// 프로젝트 목록의 Code / Design 필터
const bar = document.querySelector('[data-filter-bar]');
const status = document.querySelector('[data-filter-status]');
const empty = document.querySelector('[data-filter-empty]');
const langSwitch = document.querySelector('[data-lang-switch]');
const buttons = [...document.querySelectorAll('[data-filter]')];
const items = [...document.querySelectorAll('[data-tags]')];

function apply(filter) {
  let visible = 0;
  for (const item of items) {
    const match = filter === 'All' || item.dataset.tags.split(',').includes(filter);
    item.hidden = !match;
    if (match) visible += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  const template = visible === 1 ? status.dataset.countOne : status.dataset.countOther;
  status.textContent = template.replace('{n}', String(visible));
  empty.hidden = visible > 0;
  // 언어를 바꿔도 같은 필터가 유지되도록 합니다.
  langSwitch.search = filter === 'All' ? '' : `?tag=${filter}`;
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    apply(filter);
    // 뒤로 왔을 때나 링크를 공유할 때 필터가 유지되도록 주소에 남깁니다.
    const url = new URL(location.href);
    if (filter === 'All') url.searchParams.delete('tag');
    else url.searchParams.set('tag', filter);
    try {
      history.replaceState(null, '', url);
    } catch {
      // 일부 브라우저는 파일로 열었을 때 주소 변경을 막습니다. 필터 동작에는 영향이 없습니다.
    }
  });
}

const requested = new URLSearchParams(location.search).get('tag');
apply(buttons.some((button) => button.dataset.filter === requested) ? requested : 'All');
bar.hidden = false;
