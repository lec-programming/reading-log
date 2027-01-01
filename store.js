// 기록을 읽고 저장한다. 화면은 모른다. localStorage는 여기에서만 부른다.
const KEY = 'reading-log';
const VERSION = 1;

function parseLog(text) {
  if (text === null) return { version: VERSION, nextId: 1, books: [] };
  const log = JSON.parse(text); // 깨진 글자면 여기서 오류가 난다
  if (log.version > VERSION) throw new Error('새 판에서 저장한 기록');
  if (!Array.isArray(log.books)) throw new Error('독서 기록이 아님');
  return log;
}

function loadLog() {
  return parseLog(localStorage.getItem(KEY));
}

// 기록을 바꾸는 함수를 받는다. saveLog((log) => addBook(log, book))처럼 부른다.
function saveLog(change) {
  const log = change(loadLog()); // 바로 전에 다시 읽는다
  localStorage.setItem(KEY, JSON.stringify(log)); // 자리가 없으면 오류가 난다
  return log;
}

// 받은 기록을 고치지 않고 새로 만들어 돌려준다.
function addBook(log, book) {
  const added = { id: log.nextId, ...book };
  return { ...log, nextId: log.nextId + 1, books: [...log.books, added] };
}

function changeBook(log, id, changes) {
  if (!log.books.some((book) => book.id === id)) throw new Error('없는 책');
  const books = log.books.map((book) => (book.id === id ? { ...book, ...changes } : book));
  return { ...log, books };
}

// nextId는 그대로 둔다. 지운 번호를 다시 쓰지 않는다.
function removeBook(log, id) {
  return { ...log, books: log.books.filter((book) => book.id !== id) };
}
