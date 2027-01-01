// 화면 모형이 함께 쓰는 예시와 규칙. 오늘은 2027년 5월 17일이라고 친다.
const TODAY = '2027-05-17';
const LIMITS = { title: 100, author: 50, note: 200 };
const COVERS = ['#39434d', '#23527c', '#2b6558', '#8a5a0a', '#5b3f78', '#a93c29', '#8c2f4f'];

// 보통 때 보이는 다섯 권. 올해 읽은 책은 세 권이다.
const BOOKS = [
  { id: 1, title: '1984', author: '조지 오웰', finished: '2026-12-28', stars: 5, note: '텔레비전을 끄고 싶어졌다' },
  { id: 2, title: '운수 좋은 날', author: '현진건', finished: '2027-01-20', stars: 4, note: '제목과 반대인 하루' },
  { id: 3, title: '어린 왕자', author: '생텍쥐페리', finished: '2027-03-02', stars: 5, note: '어릴 때와 다르게 읽힌다' },
  { id: 4, title: '노인과 바다', author: '헤밍웨이', finished: '', stars: 0, note: '' },
  { id: 5, title: '동백꽃', author: '김유정', finished: '2027-05-12', stars: 4, note: '감자가 먹고 싶다' },
];

// 책이 많을 때 더하는 책. 모두 올해가 아니라서 올해 권수는 그대로 세 권이다.
const MORE = [
  ['메밀꽃 필 무렵', '이효석', '2026-11-30', 4], ['데미안', '헤르만 헤세', '2026-11-08', 4], ['날개', '이상', '2026-10-19', 3],
  ['동물농장', '조지 오웰', '2026-10-02', 5], ['소나기', '황순원', '2026-09-13', 4], ['변신', '프란츠 카프카', '2026-08-29', 4],
  ['모모', '미하엘 엔데', '2026-08-11', 5], ['봄봄', '김유정', '2026-07-26', 4], ['오만과 편견', '제인 오스틴', '2026-07-04', 4],
  ['광장', '최인훈', '2026-06-06', 5], ['이방인', '알베르 카뮈', '2026-05-17', 3], ['갈매기의 꿈', '리처드 바크', '2026-04-25', 3],
  ['프랑켄슈타인', '메리 셸리', '2026-03-14', 5], ['무진기행', '김승옥', '2026-02-21', 4], ['파리 대왕', '윌리엄 골딩', '2026-01-31', 4],
  ['위대한 개츠비', 'F. 스콧 피츠제럴드', '2025-12-24', 3], ['멋진 신세계', '올더스 헉슬리', '2025-11-15', 4],
  ['사랑손님과 어머니', '주요섭', '2025-10-09', 4], ['80일간의 세계 일주', '쥘 베른', '2025-08-20', 5],
  ['수레바퀴 아래서', '헤르만 헤세', '2025-07-02', 4], ['톰 소여의 모험', '마크 트웨인', '2025-05-05', 4],
  ['지킬 박사와 하이드 씨', '로버트 루이스 스티븐슨', '2025-03-18', 4], ['호밀밭의 파수꾼', 'J. D. 샐린저', '2025-02-03', 2],
].map(([title, author, finished, stars], i) => ({ id: 101 + i, title, author, finished, stars, note: '' }));

// 제목만 적은 책, 긴 책
const PLAIN = { id: 90, title: '모비 딕', author: '', finished: '', stars: 0, note: '' };
const LONG = [
  { id: 91, title: '이상한 나라의 앨리스와 거울 나라의 앨리스를 한 권으로 묶고 처음 나온 그림까지 모두 실은 두꺼운 책', author: '루이스 캐럴 글, 존 테니얼 그림', finished: '2026-12-05', stars: 3,
    note: '이야기는 꿈처럼 이어지는데 말장난이 많아서 우리말로 옮긴 사람이 고생했겠다. 그림을 먼저 보고 읽으면 훨씬 잘 읽힌다. 체셔 고양이가 웃음만 남기고 사라지는 장면이 가장 좋았고, 재판 장면은 어수선해서 두 번 읽었다. 거울 나라는 체스를 알면 더 재미있을 것 같다. 들고 다니기는 어렵고, 자기 전에 한 장씩 읽기에 알맞다. 다음에는 원문도 읽고 싶다.' },
  { id: 92, title: '띄어쓰기없이길게적은제목도화면밖으로나가지않고다음줄로꺾여야합니다', author: '', finished: '2026-12-01', stars: 0, note: '' },
];

const query = new URLSearchParams(location.search);
// “노인과 바다”를 오늘 다 읽은 다음의 모습
if (query.has('done')) Object.assign(BOOKS[3], { finished: TODAY, stars: 5, note: '잡은 고기보다 버틴 하루가 남는다' });

const picked = [...BOOKS, ...MORE, PLAIN, ...LONG].find((book) => book.id === Number(query.get('id')));
const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
// 올해면 월과 일만, 다른 해면 연도까지 보여 준다.
const day = (date) => {
  const [year, month, dayOfMonth] = date.split('-').map(Number);
  return (date.slice(0, 4) === TODAY.slice(0, 4) ? '' : `${year}년 `) + `${month}월 ${dayOfMonth}일`;
};
// 다 읽은 날이 가까운 것부터. 같은 날이면 나중에 넣은 것이 앞에 온다.
const sortDone = (books) => books.filter((book) => book.finished).sort((a, b) => b.finished.localeCompare(a.finished) || b.id - a.id);
const sortReading = (books) => books.filter((book) => !book.finished).sort((a, b) => b.id - a.id);
const countInYear = (books, year = TODAY.slice(0, 4)) => books.filter((book) => book.finished.startsWith(year)).length;
// 틀린 칸의 이름과 까닭. 비어 있으면 저장해도 된다. 날짜를 덜 적으면 값이 비므로 칸에 직접 물어본다.
const checkBook = (book, dateInput) => ({
  ...(book.title.trim() ? {} : { title: '제목을 적어 주세요' }),
  ...(book.finished > TODAY ? { finished: '아직 오지 않은 날입니다' } : {}),
  ...(dateInput.validity.badInput ? { finished: '날짜를 끝까지 적어 주세요' } : {}),
});

const make = (tag, text = '', className = '') => {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
};
const rated = (book, className = '') => {
  const rating = make('span', stars(book.stars), className);
  rating.setAttribute('role', 'img');
  rating.setAttribute('aria-label', `별점 5점 가운데 ${book.stars}점`);
  return rating;
};
// 표지 한 장. 번호가 같으면 색도 같다. 제목이 길면 글자를 줄이고, 그래도 넘치면 표지가 길어진다.
const makeCover = (book) => {
  const cover = make('div', '', `cover${book.title.length > 18 ? ' is-long' : ''}`);
  cover.style.setProperty('--cover', COVERS[book.id % COVERS.length]);
  cover.append(make('b', book.title), make('small', book.author));
  return cover;
};
// 책장에 꽂힌 한 권. 표지 아래에 별점과 다 읽은 날을 적는다.
const makeBook = (book, href) => {
  const item = make('li');
  const link = make('a');
  const under = make('p');
  link.href = href;
  if (book.stars) under.append(rated(book, 'stars'));
  if (book.finished) under.append(day(book.finished));
  link.append(makeCover(book), under);
  item.append(link);
  return item;
};
// 모형 맨 아래에 다른 모습으로 가는 길을 그린다. 프로그램에는 없는 것이다.
const views = (list, note = '화면 모형입니다.') => {
  if (query.has('bare')) return;
  const here = location.pathname.split('/').at(-1) + location.search;
  const box = make('p', `${note} 다른 모습: `, 'mock');
  box.append(...list.flatMap(([href, name], i) => {
    const link = make(href === here ? 'b' : 'a', name);
    if (href !== here) link.href = href;
    return i ? [' · ', link] : [link];
  }));
  document.body.append(box);
};
