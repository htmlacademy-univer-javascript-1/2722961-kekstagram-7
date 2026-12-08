const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

// Получение данных
const getData = () =>
  fetch(`${SERVER_URL}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка загрузки данных');
      }
      return response.json();
    });

// Отправка данных
const sendData = (body) =>
  fetch(SERVER_URL, {
    method: 'POST',
    body: body,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка отправки данных');
      }
      return response.json();
    });

export { getData, sendData };
