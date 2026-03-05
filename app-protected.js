const express = require('express');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');

// "База данных" пользователя
let user = {
  id: 1,
  email: 'user@example.com'
};

// Добавляем CSRF-защиту
app.use(csrfProtection);

// Главная страница с формой (защищённая версия)
app.get('/', (req, res) => {
  res.render('profile', { 
    email: user.email,
    csrfToken: req.csrfToken()
  });
});

// Защищённый обработчик смены email (с CSRF-защитой)
app.post('/update-email', (req, res) => {
  user.email = req.body.email;
  res.redirect('/');
});

app.listen(3000, () => console.log('Защищённый сервер запущен на http://localhost:3000'));

