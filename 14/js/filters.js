// 1. Функция debounce (берем из скриншота, адаптируем под наш стиль)
const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;
  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

// 2. Находим элементы фильтра
const filtersBlock = document.querySelector('.img-filters');
const filterRandom = document.querySelector('#filter-random');
const filterDiscussed = document.querySelector('#filter-discussed');
const filtersForm = document.querySelector('.img-filters__form');

let currentPhotos = []; // Здесь будем хранить исходный массив с сервера

// 3. Функции-фильтры
const getRandomPhotos = (photos) => {
  // Делаем копию массива, перемешиваем и берем 10
  const shuffled = [...photos].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 10);
};

const getDiscussedPhotos = (photos) => [...photos].sort((a, b) => b.comments.length - a.comments.length);

const getDefaultPhotos = (photos) => photos;

// 4. Функция активации кнопки
const changeActiveButton = (activeButton) => {
  const buttons = filtersForm.querySelectorAll('.img-filters__button');
  buttons.forEach((btn) => btn.classList.remove('img-filters__button--active'));
  activeButton.classList.add('img-filters__button--active');
};

// 5. Основная функция применения фильтра
const applyFilter = (filteredPhotos, renderFunction) => {
  // Очищаем текущую галерею (находим контейнер и удаляем все ссылки .picture)
  const picturesContainer = document.querySelector('.pictures');
  const currentPictures = picturesContainer.querySelectorAll('.picture');
  currentPictures.forEach((picture) => picture.remove());

  // Отрисовываем новые
  renderFunction(filteredPhotos);
};

// 6. Инициализация фильтров (вызывается из main.js после загрузки данных)
const initFilters = (photos, renderFunction) => {
  currentPhotos = photos;

  // Показываем блок фильтров (убираем класс img-filters--inactive)
  filtersBlock.classList.remove('img-filters--inactive');

  // Оборачиваем обработчик клика в debounce
  const onFilterClick = debounce((evt) => {
    const target = evt.target;
    if (!target.classList.contains('img-filters__button')) {return; }

    changeActiveButton(target);

    // Выбираем, какой фильтр применить
    if (target === filterRandom) {
      applyFilter(getRandomPhotos(currentPhotos), renderFunction);
    } else if (target === filterDiscussed) {
      applyFilter(getDiscussedPhotos(currentPhotos), renderFunction);
    } else {
      applyFilter(getDefaultPhotos(currentPhotos), renderFunction);
    }
  });

  // Вешаем обработчик на весь блок фильтров (делегирование)
  filtersForm.addEventListener('click', onFilterClick);
};

export { initFilters };
