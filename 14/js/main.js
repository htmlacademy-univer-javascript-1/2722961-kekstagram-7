import { getData } from './api.js';
import { renderPictures } from './render.js';
import { showErrorMessage } from './messages.js';
import { initFilters } from './filters.js'; // Импортируем наш новый модуль

getData()
  .then((photos) => {
    // 1. Отрисовываем все фото
    renderPictures(photos);

    // 2. Инициализируем фильтры и передаем им массив и функцию отрисовки
    initFilters(photos, renderPictures);
  })
  .catch(() => {
    showErrorMessage();
  });
