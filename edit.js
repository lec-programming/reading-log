// 칸에 적은 것을 모아 저장을 부탁한다.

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
  const cover = makeCover({ ...readForm(), id: loadLog().nextId });
  cover.setAttribute('aria-hidden', 'true');
  at('preview').replaceChildren(cover);
}

at('form').addEventListener('input', drawTyped);

at('clear').addEventListener('click', () => setStars(0));

at('form').addEventListener('submit', (event) => {
  event.preventDefault();
  saveLog((log) => addBook(log, readForm()));
  at('save').disabled = true; // 빠르게 두 번 눌러도 한 권만 들어간다
  location.href = 'index.html';
});

drawTyped();
