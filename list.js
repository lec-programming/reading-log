// 목록을 그린다.

// 책장에 꽂힌 한 권. 표지 아래에 별점과 다 읽은 날을 적는다.
function makeItem(book) {
  const item = make('li');
  const link = make('a');
  const under = make('p');
  link.href = `book.html?id=${book.id}`;
  if (book.stars > 0) under.append(makeStars(book.stars));
  if (book.finished !== '') under.append(showDay(book.finished));
  link.append(makeCover(book), under);
  item.append(link);
  return item;
}

// 책이 없으면 제목도 그리지 않는다.
function drawShelf(name, list) {
  if (list.length === 0) return;
  const shelf = make('ul', '', 'shelf');
  shelf.append(...list.map(makeItem));
  at('books').append(make('h2', name), shelf);
}

const { books } = loadLog();
at('count').textContent = countInYear(books, today().slice(0, 4));
drawShelf('읽는 중', sortReading(books));
drawShelf('다 읽은 책', sortDone(books));
if (books.length === 0) {
  at('books').append(make('p', '아직 적은 책이 없습니다. 지금 읽는 책부터 넣어 보세요.', 'note'));
}
