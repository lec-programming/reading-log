// 칸을 채우고, 적은 것을 살피고, 저장을 부탁한다.
const query = new URLSearchParams(location.search);
const isNew = !query.has('id'); // 번호 없이 열면 새 책을 넣는다
const id = Number(query.get('id'));

let log = null;
try {
  log = loadLog();
} catch {
  // 읽지 못했으면 null로 남는다. 아래에서 까닭을 보여 준다.
}
const book = log?.books.find((one) => one.id === id);

function fillForm(book) {
  for (const name of ['title', 'author', 'finished', 'note']) at(name).value = book[name];
  setStars(book.stars);
}

function readForm() {
  return {
    title: at('title').value.trim(),
    author: at('author').value.trim(),
    finished: at('finished').value,
    stars: Number(at('form').elements.stars.value), // 고르지 않았으면 0
    note: at('note').value.trim(),
  };
}

function setStars(count) {
  for (const pick of at('form').elements.stars) pick.checked = Number(pick.value) === count;
}

// 적는 대로 글자 수와 왼쪽의 표지가 바뀐다.
function drawTyped() {
  at('length').textContent = `${at('note').value.length}/${at('note').maxLength}`;
  const cover = makeCover({ ...readForm(), id: isNew ? log.nextId : id });
  cover.setAttribute('aria-hidden', 'true');
  at('preview').replaceChildren(cover);
}

// 칸 아래에 까닭을 적는다. 까닭이 없으면 지운다.
function showError(name, error = '') {
  at(`${name}Error`).textContent = error;
  at(name).setAttribute('aria-invalid', error !== '');
}

// 틀린 칸마다 까닭을 적고, 첫 번째 틀린 칸으로 커서를 옮긴다.
function showErrors(errors) {
  for (const name of ['title', 'finished']) showError(name, errors[name]);
  const [firstWrong] = Object.keys(errors);
  if (firstWrong) at(firstWrong).focus();
}

// 까닭이 나온 칸은 적는 동안 다시 살핀다. 맞게 고치면 저장하지 않아도 까닭이 사라진다.
function recheck({ target }) {
  if (target.getAttribute('aria-invalid') !== 'true') return;
  showError(target.id, checkBook(readForm(), at('finished'))[target.id]);
}

// 처음 모습과 달라졌는지 본다. 덜 적은 날짜도 적은 것이다.
function isChanged() {
  return JSON.stringify(readForm()) !== before || at('finished').validity.badInput;
}

at('form').addEventListener('input', drawTyped);
at('form').addEventListener('input', recheck);

at('clear').addEventListener('click', () => setStars(0));

at('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const typed = readForm();
  const errors = checkBook(typed, at('finished'));
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;
  try {
    saveLog((log) => (isNew ? addBook(log, typed) : changeBook(log, id, typed)));
  } catch {
    at('saveError').textContent = '저장하지 못했습니다. 적은 것은 그대로 있으니 다른 곳에 옮겨 적어 두세요.';
    return;
  }
  at('save').disabled = true; // 빠르게 두 번 눌러도 한 권만 들어간다
  location.href = at('back').href; // 넣었으면 목록, 고쳤으면 그 책
});

at('back').addEventListener('click', (event) => {
  if (!isChanged()) return;
  event.preventDefault();
  at('ask').hidden = false;
  at('stay').focus(); // 엔터를 잘못 눌러도 사라지지 않는다
});

at('stay').addEventListener('click', () => {
  at('ask').hidden = true;
  at('back').focus();
});

// 없는 번호로 열거나 기록을 읽지 못하면 빈 칸을 보여 주지 않는다. 고치려다 새 책을 넣게 된다.
function showMissing() {
  if (!log) at('missing').textContent = BROKEN;
  at('heading').hidden = true;
  at('form').hidden = true;
  at('missing').hidden = false;
  const back = make('a', '목록으로', 'back');
  back.href = 'index.html';
  at('preview').append(back);
}

if (book) {
  at('heading').textContent = '책 고치기';
  at('back').href = `book.html?id=${id}`;
  fillForm(book);
  if (query.has('today')) at('finished').value = today();
}
at('leave').href = at('back').href;
const before = JSON.stringify(readForm()); // 여기까지가 처음 모습이다

if (book || (isNew && log)) drawTyped();
else showMissing();
