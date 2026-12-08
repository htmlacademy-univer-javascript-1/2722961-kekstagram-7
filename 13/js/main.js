import { getData } from './api.js';
import { renderPictures } from './render.js';
import { showErrorMessage } from './messages.js';

// Загрузка с сервера сразу после открытия страницы
getData()
  .then((photos) => {
    // Отрисовка миниатюр
    renderPictures(photos);
  })
  .catch(() => {
    showErrorMessage();
  });
