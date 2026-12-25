import { getData } from './api.js';
import { renderPictures } from './render.js';
import { showDataErrorMessage } from './messages.js';
import { initFilters } from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    // Отрисовываем все фото
    renderPictures(photos);

    // Инициализируем фильтры и передаем им массив и функцию отрисовки
    initFilters(photos, renderPictures);
  })
  .catch(() => {
    showDataErrorMessage();
  });
