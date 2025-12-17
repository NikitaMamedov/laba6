import fs from 'fs';
import https from 'https';
import express from 'express';

const app = express();

// Пример маршрута
app.get('/', (req, res) => {
  res.send('HTTPS работает!');
});

// Настройки HTTPS
const options = {
  pfx: fs.readFileSync('myserver.pfx'),  // путь к твоему PFX
  passphrase: 'MyP@ssw0rd123'            // если PFX защищён паролем
};

// Запуск HTTPS на порту 8443 (лучше для разработки)
https.createServer(options, app).listen(8443, () => {
  console.log('HTTPS сервер запущен на порту 8443');
});
