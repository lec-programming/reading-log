// 책 한 권에 적은 것을 모두 보여 준다.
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
  at('page').hidden = false;
}

const book = loadLog().books.find((one) => one.id === id);
if (book) drawBook(book);
else at('missing').hidden = false;
