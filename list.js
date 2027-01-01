// 목록을 그린다.

// 저장을 만들기 전에 쓰는 예시
const books = [
  { id: 1, title: '1984', author: '조지 오웰', finished: '2026-12-28', stars: 5, note: '텔레비전을 끄고 싶어졌다' },
  { id: 2, title: '운수 좋은 날', author: '현진건', finished: '2027-01-20', stars: 4, note: '제목과 반대인 하루' },
  { id: 3, title: '어린 왕자', author: '생텍쥐페리', finished: '2027-03-02', stars: 5, note: '어릴 때와 다르게 읽힌다' },
  { id: 4, title: '노인과 바다', author: '헤밍웨이', finished: '', stars: 0, note: '' },
  { id: 5, title: '동백꽃', author: '김유정', finished: '2027-05-12', stars: 4, note: '감자가 먹고 싶다' },
];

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

at('count').textContent = countInYear(books, today().slice(0, 4));
drawShelf('읽는 중', sortReading(books));
drawShelf('다 읽은 책', sortDone(books));
