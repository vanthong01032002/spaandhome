require('./scripts/restore-images');
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));
const pagesDir = path.join(__dirname, 'pages');
function sendPage(res, slug) {
  const file = path.join(pagesDir, slug + '.html');
  if (fs.existsSync(file)) return res.sendFile(file);
  return res.status(404).send('404');
}
app.get('/', (req, res) => sendPage(res, 'index'));
app.get('/:slug', (req, res) => sendPage(res, req.params.slug));
app.post('*', (req, res) => {
  res.send('<script>alert("Cảm ơn bạn đã liên hệ! SPA 24/7 HOME MASSAGE sẽ phản hồi sớm nhất.");history.back();</script>');
});
app.listen(PORT, () => console.log('SPA 24/7 HOME MASSAGE http://localhost:' + PORT));
