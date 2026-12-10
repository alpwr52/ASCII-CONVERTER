const {app, BrowserWindow} = require('electron');
const path = require('path');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1200, height: 800, backgroundColor: '#000000', autoHideMenuBar: true,
    title: 'ASCII Dönüştürücü', icon: path.join(__dirname, 'icon.png'),
    webPreferences: {backgroundThrottling: false} // küçültülünce kayıt takılmasın
  });
  win.removeMenu();
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
