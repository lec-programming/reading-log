// 책을 살피고, 늘어놓고, 세고, 그린다. 저장은 모른다.
const COVERS = ['#39434d', '#23527c', '#2b6558', '#8a5a0a', '#5b3f78', '#a93c29', '#8c2f4f'];
const BROKEN = '저장한 기록을 읽지 못했습니다. 기록은 지우지 않고 그대로 두었습니다.';

const at = (id) => document.getElementById(id);

// 내 컴퓨터의 날짜로 센다. toISOString()은 세계 표준시라 아침 9시까지 어제가 나온다.
function today(now = new Date()) {
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

// 올해면 “5월 12일”, 다른 해면 “2026년 12월 28일”
function showDay(date) {
  const [year, month, day] = date.split('-').map(Number);
  const isThisYear = date.slice(0, 4) === today().slice(0, 4);
  return `${isThisYear ? '' : `${year}년 `}${month}월 ${day}일`;
}

// 틀린 칸의 이름과 까닭. 비어 있으면 저장해도 된다.
// 날짜를 덜 적으면 값이 비어 있어서, 비운 것인지 덜 적은 것인지 칸에 직접 물어본다.
function checkBook(book, dateInput) {
  const errors = {};
  if (book.title === '') errors.title = '제목을 적어 주세요';
  if (book.finished > today()) errors.finished = '아직 오지 않은 날입니다';
  if (dateInput.validity.badInput) errors.finished = '날짜를 끝까지 적어 주세요';
  return errors;
}

// 다 읽은 날이 가까운 것부터. 같은 날이면 나중에 넣은 것이 앞에 온다.
function sortDone(books) {
  return books
    .filter((book) => book.finished !== '')
    .sort((a, b) => b.finished.localeCompare(a.finished) || b.id - a.id);
}

function sortReading(books) {
  return books.filter((book) => book.finished === '').sort((a, b) => b.id - a.id);
}

// 다 읽은 날의 앞 네 글자가 그해인 책만 센다. 읽는 중인 책은 비어 있어서 세지 않는다.
function countInYear(books, year) {
  return books.filter((book) => book.finished.startsWith(year)).length;
}

// 태그 하나를 만든다. 글은 textContent로 넣어서 제목에 <b>가 있어도 글자 그대로 보인다.
function make(tag, text = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function makeStars(count) {
  const stars = make('span', '★'.repeat(count) + '☆'.repeat(5 - count), 'stars');
  stars.setAttribute('role', 'img');
  stars.setAttribute('aria-label', `별점 5점 가운데 ${count}점`);
  return stars;
}

// 표지 한 장. 번호가 같으면 색도 같다. 제목이 길면 글자를 줄인다.
function makeCover(book) {
  const cover = make('div', '', book.title.length > 18 ? 'cover is-long' : 'cover');
  cover.style.setProperty('--cover', COVERS[book.id % COVERS.length]);
  cover.append(make('b', book.title), make('small', book.author));
  return cover;
}
