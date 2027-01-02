# 독서 기록

읽은 책을 한 줄 느낌과 함께 적어 두고, 올해 몇 권 읽었는지 보여 줍니다.
읽고 나면 무슨 책이었는지 자꾸 잊어서 만듭니다. Windows와 Mac에서 켜는 Electron 앱입니다.

- 할 수 있는 일: 책 넣기, 목록과 올해 권수 보기, 고치고 지우기
- 아직 없는 일: 찾기, 올해 돌아보기, 내보내기와 가져오기

고급프로그래밍(SIT1001) 개인 프로젝트의 샘플입니다. 문서와 프로그램을 어느 정도로 만들면 되는지 보여 줍니다.

## 1분 영상

[![책 표지에 물음표가 그려진 영상의 첫 장면](docs/video.jpg)](https://github.com/lec-programming/reading-log/releases/download/v1.0.3/reading-log-1min.mp4)

누르면 영상 파일을 받습니다. 무엇을 몇 초씩 담았는지는 [video.md](docs/text/video.md)에 있습니다.

## 받아서 켜기

[Releases](https://github.com/lec-programming/reading-log/releases/latest)의 Assets에서 내 컴퓨터에 맞는 파일을 받습니다.

| 내 컴퓨터 | 받을 파일 |
| --- | --- |
| Windows (대부분) | `reading-log-win-x64.exe` |
| Windows, ARM 칩 | `reading-log-win-arm64.exe` |
| Mac, Apple 칩 (M1 이후) | `reading-log-mac-arm64.dmg` |
| Mac, Intel 칩 | `reading-log-mac-x64.dmg` |

어느 쪽인지 모르면 Windows는 설정의 **시스템 → 정보**에서 시스템 종류를, Mac은 Apple 메뉴의 **이 Mac에 관하여**에서 칩을 봅니다.

**Windows**

1. 받은 `.exe`를 두 번 누릅니다.
2. “Windows의 PC 보호”가 나오면 **추가 정보**를 누르고 **실행**을 누릅니다.
3. 설치가 끝나면 저절로 켜집니다. 처음 한 번만 하고, 30초쯤 걸립니다.
4. 다음부터는 바탕 화면의 `Reading Log`를 두 번 누릅니다.

지울 때는 설정의 **앱 → 설치된 앱**에서 지웁니다. 적어 둔 책은 남습니다.

**Mac**

1. 받은 `.dmg`를 두 번 누르고, `Reading Log`를 옆의 `Applications`로 끌어다 놓습니다.
2. 응용 프로그램 폴더에서 `Reading Log`를 두 번 누릅니다.
3. 열지 않는다는 창이 나오면 **완료**를 누릅니다. **휴지통으로 이동**을 누르면 앱이 지워집니다.
4. 시스템 설정의 **개인정보 보호 및 보안**에서 아래로 내려가 **그래도 열기**를 누르고, Mac의 암호를 넣습니다.

**그래도 열기**가 보이지 않거나 “손상되었다”고 나오면 터미널에서 아래 명령을 실행하고 다시 켭니다. “인터넷에서 받음”이라는 표시를 지우는 명령입니다.

```sh
xattr -dr com.apple.quarantine "/Applications/Reading Log.app"
```

경고는 서명하지 않은 앱이라서 나옵니다. 처음 켤 때 한 번만 허락하면 됩니다.

## 기록은 어디에 있나

내 컴퓨터에만 저장합니다. 다른 컴퓨터에는 따라오지 않습니다. 앱 파일을 지우거나 새 판으로 바꿔도 남습니다.

| | 폴더 |
| --- | --- |
| Windows | `%APPDATA%\reading-log` |
| Mac | `~/Library/Application Support/reading-log` |

이 폴더를 지우면 기록도 사라집니다.

## 코드에서 켜기

Node.js 22가 필요합니다. 저장소를 내려받은 폴더에서 차례대로 실행합니다.

```sh
npm install
```

```sh
npm start
```

codespace에는 필요한 것이 모두 깔려 있습니다. `npm start`를 실행하고 **포트** 탭에서 6080을 열면 가상 화면에 앱이 보입니다.

| 파일 | 하는 일 |
| --- | --- |
| `main.js` | 창을 엽니다 |
| `index.html`, `list.js` | 목록 |
| `book.html`, `book.js` | 한 권 보기 |
| `edit.html`, `edit.js` | 책 쓰기 |
| `store.js` | 기록을 읽고 저장합니다 |
| `books.js` | 책을 살피고, 늘어놓고, 세고, 표지를 그립니다 |
| `style.css` | 생김새 |

## 문서

| 폴더 | 담는 것 | 먼저 볼 것 |
| --- | --- | --- |
| `docs/text` | 글로 쓴 계획. 여기서 시작합니다 | [plan.md](docs/text/plan.md), 전체 차례는 [README.md](docs/text/README.md) |
| `docs/html` | 계획을 구체화한 설계 문서 열 쪽 | `index.html` |
| `docs/design` | 눌러 보는 화면 모형. 비었을 때, 틀렸을 때의 모습까지 | `index.html` |

처음부터 이만큼 쓰지 않았습니다. `plan.md` 하나로 시작해서, 답하지 못한 물음이 생길 때마다 늘렸습니다.

문서는 앱이 아니라 브라우저로 봅니다. 저장소를 내려받아 `docs/html/index.html`을 두 번 누릅니다. codespace에서는 터미널에서 다음을 실행하고,
나온 주소 뒤에 `/html/`을 붙입니다.

```sh
python3 -m http.server --directory docs
```
