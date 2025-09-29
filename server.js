const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.set('view engine', 'ejs');

function renderWithLayout(res, view, options) {
  res.render(view, options, (err, html) => {
    if (err) throw err;
    res.render('layout', { pageTitle: options.pageTitle, body: html });
  });
}

// Middleware heures ouvrables (comme avant)
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;
  if (isWeekday && isWorkingHour) next();
  else res.status(403).send('<h1>Service indisponible en dehors des heures ouvrables (Lun-Ven, 9h-17h)</h1>');
});

app.get('/', (req, res) => {
  renderWithLayout(res, 'home', { pageTitle: 'Accueil' });
});

app.get('/services', (req, res) => {
  renderWithLayout(res, 'services', { pageTitle: 'Nos services' });
});

app.get('/contact', (req, res) => {
  renderWithLayout(res, 'contact', { pageTitle: 'Contactez-nous' });
});

app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});