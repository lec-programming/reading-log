// 설계 문서가 함께 쓰는 것. 위쪽 메뉴와 아래쪽 앞뒤 쪽을 그린다.
const PAGES = [
  ['index', '한눈에'], ['flow', '쓰는 장면'], ['features', '기능'], ['screens', '화면'], ['data', '자료 구조'],
  ['rules', '움직임과 예외'], ['style', '생김새'], ['code', '코드 구조'], ['schedule', '만드는 순서'], ['tests', '확인표'],
];
const el = (tag, text = '', attributes = {}) => {
  const element = document.createElement(tag);
  element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
};
// 단추를 한 줄로 놓고 하나만 눌린 채로 둔다.
const choose = (box, names, show, first = 0) => {
  const buttons = names.map((name, i) => {
    const button = el('button', name, { type: 'button' });
    button.onclick = () => {
      buttons.forEach((other) => other.setAttribute('aria-pressed', other === button));
      show(i);
    };
    return button;
  });
  box.append(...buttons);
  buttons[first].click();
  return buttons;
};
// 줄마다 칸의 글을 넣은 표. 첫 줄은 제목이다.
const fillTable = (table, rows) => table.replaceChildren(...rows.map((row, i) => {
  const line = el('tr');
  line.append(...row.map((cell) => (cell instanceof Node ? cell : el(i ? 'td' : 'th', cell))));
  return line;
}));

const current = PAGES.findIndex(([file]) => location.pathname.endsWith(`/${file}.html`));
const nav = el('nav', '', { 'aria-label': '설계 문서' });
nav.append(...PAGES.map(([file, name], i) => el('a', name, { href: `${file}.html`, ...(i === current ? { 'aria-current': 'page' } : {}) })));
document.body.prepend(nav);
const next = el('div', '', { class: 'next' });
if (current > 0) next.append(el('a', `앞: ${PAGES[current - 1][1]}`, { href: `${PAGES[current - 1][0]}.html` }));
if (PAGES[current + 1]) next.append(el('a', `다음: ${PAGES[current + 1][1]}`, { href: `${PAGES[current + 1][0]}.html` }));
document.body.append(next);
