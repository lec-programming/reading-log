const { app, BrowserWindow } = require('electron');

let win;

function openWindow() {
  win = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 480,
    minHeight: 480,
    show: false, // 다 그린 뒤에 보여 준다
    backgroundColor: '#f5f6f4', // 화면을 옮겨 갈 때 하얗게 번쩍이지 않는다
    // 제목 줄을 없애고 화면을 창 끝까지 그린다. 닫기 단추는 그대로 남는다.
    titleBarStyle: 'hidden',
    titleBarOverlay: { color: '#f5f6f4', symbolColor: '#1b2420', height: 44 },
  });
  win.once('ready-to-show', () => win.show());
  // 글자를 키운 채로 화면을 옮겨도 크기가 그대로다. 그냥 두면 파일마다 따로 기억한다.
  let zoom = 1;
  win.webContents.on('did-start-navigation', () => { zoom = win.webContents.getZoomFactor(); });
  win.webContents.on('did-navigate', () => win.webContents.setZoomFactor(zoom));
  win.loadFile('index.html');
}

// 두 번 켜면 두 번째는 그냥 끝나고, 켜 둔 창이 앞으로 나온다. 둘이 함께 저장하면 기록이 어긋난다.
if (app.requestSingleInstanceLock()) {
  app.whenReady().then(openWindow);
  app.on('second-instance', () => {
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.on('window-all-closed', () => app.quit());
} else {
  app.quit();
}
