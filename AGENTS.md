# AGENTS.md

읽은 책을 적어 두는 작은 웹 프로그램. 혼자, 한 컴퓨터에서 쓴다.

- 할 일과 안 할 일은 `docs/text/plan.md`가 기준이다. 거기 없는 기능은 만들지 않는다.
- 계획이 바뀌면 `docs/text`, `docs/html`, `docs/design` 차례로 고친다. 셋이 어긋나면 먼저 알려 준다.
- `docs/html/tasks.js`는 `features.md`, `schedule.md`, `tests.md`를 옮긴 것이다. 글을 고치면 함께 고친다.
- 화면에 나오는 말은 `docs/text/wording.md`에 있는 것만 쓴다.
- HTML, CSS, JavaScript만 쓴다. 라이브러리와 서버를 쓰지 않는다.
- 문서와 화면의 글은 한국어로, 짧은 문장으로 쓴다.
- `docs/design`은 모형이다. 화면의 짜임과 생김새는 그대로 따르고, 스크립트는 프로그램의 코드로 옮겨 쓰지 않는다. 모형은 저장하지 않는다.
- 책과 느낌은 지어낸 예시만 넣는다. 실제 사람의 기록을 넣지 않는다.
- `main`에 바로 커밋하지 않는다. 브랜치를 만들고 PR을 연다.
