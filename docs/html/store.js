// 코드의 뼈대. “자료 구조”와 “코드 구조”에서 보여 주고 실제로 돌려 본다. today는 프로그램에서 books.js에 둔다.
const KEY = 'reading-log';
const VERSION = 1;

function today(now = new Date()) {
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

function parseLog(text) {
  if (text === null) return { version: VERSION, nextId: 1, books: [] };
  const log = JSON.parse(text); // 깨진 글자면 여기서 오류가 난다
  if (log.version > VERSION) throw new Error('새 판에서 저장한 기록');
  if (!Array.isArray(log.books)) throw new Error('독서 기록이 아님');
  return log;
}

function addBook(log, book) {
  const added = { id: log.nextId, ...book };
  return { ...log, nextId: log.nextId + 1, books: [...log.books, added] };
}

function changeBook(log, id, changes) {
  if (!log.books.some((book) => book.id === id)) throw new Error('없는 책');
  const books = log.books.map((book) => (book.id === id ? { ...book, ...changes } : book));
  return { ...log, books };
}

function removeBook(log, id) {
  return { ...log, books: log.books.filter((book) => book.id !== id) };
}

function loadLog() {
  return parseLog(localStorage.getItem(KEY));
}

function saveLog(change) {
  const log = change(loadLog()); // 바로 전에 다시 읽는다
  localStorage.setItem(KEY, JSON.stringify(log)); // 자리가 없으면 오류가 난다
  return log;
}
