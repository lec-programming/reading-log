// 책 한 권에 적은 것을 모두 보여 주고, 지운다.
const id = Number(new URLSearchParams(location.search).get('id'));

// 비워 둔 칸은 숨기지 않고 “적지 않음”이라고 흐리게 적는다.
function put(name, text) {
  at(name).textContent = text === '' ? '적지 않음' : text;
  at(name).classList.toggle('quiet', text === '');
}

function drawBook(book) {
  put('title', book.title);
  put('author', book.author);
  put('finished', book.finished === '' ? '읽는 중' : showDay(book.finished));
  put('note', book.note);
  if (book.stars === 0) put('stars', '');
  else at('stars').append(makeStars(book.stars));
  at('side').append(makeCover(book));
  at('finish').hidden = book.finished !== '';
  at('finish').href = `edit.html?id=${book.id}&today`;
  at('edit').href = `edit.html?id=${book.id}`;
  at('question').textContent = `“${book.title}”의 기록을 지울까요? 되돌릴 수 없습니다.`;
  at('page').hidden = false;
}

at('remove').addEventListener('click', () => {
  at('ask').hidden = false;
  at('no').focus(); // 엔터를 잘못 눌러도 지워지지 않는다
});

at('no').addEventListener('click', () => {
  at('ask').hidden = true;
  at('remove').focus();
});

at('yes').addEventListener('click', () => {
  try {
    saveLog((log) => removeBook(log, id));
  } catch {
    at('ask').hidden = true;
    at('removeError').textContent = '지우지 못했습니다. 책은 그대로 있습니다.';
    at('remove').focus();
    return;
  }
  location.href = 'index.html';
});

let log = null;
try {
  log = loadLog();
} catch {
  // 읽지 못했으면 null로 남는다. 아래에서 까닭을 보여 준다.
}

const book = log?.books.find((one) => one.id === id);
if (!log) at('missing').textContent = BROKEN;
if (book) drawBook(book);
else at('missing').hidden = false;
