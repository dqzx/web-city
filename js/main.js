// Сообщение после отправки формы (сервера нет, поэтому страница не перезагружается)
var form = document.getElementById('feedback-form');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('result').textContent = 'Спасибо! Сообщение отправлено.';
    form.reset();
  });
}
