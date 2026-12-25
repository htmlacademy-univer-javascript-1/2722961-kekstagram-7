const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');
const picturesElement = document.querySelector('.pictures');

let currentPhotos = [];
let activeButtonElement = filtersFormElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

const debounce = (callback, delay = RENDER_DELAY) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

// Перемешивание по алгоритму Фишера — Йетса, исходный массив не меняется
const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];
  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }
  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (photos) => [...photos].sort((first, second) => second.comments.length - first.comments.length);

const getDefaultPhotos = (photos) => photos;

const filterIdToGetter = {
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
  'filter-default': getDefaultPhotos
};

const changeActiveButton = (buttonElement) => {
  activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
  buttonElement.classList.add(ACTIVE_BUTTON_CLASS);
  activeButtonElement = buttonElement;
};

const initFilters = (photos, renderPhotos) => {
  currentPhotos = photos;
  filtersElement.classList.remove('img-filters--inactive');

  // Подсветка кнопки меняется сразу, а перерисовка откладывается
  const renderFilteredPhotos = debounce((filterId) => {
    picturesElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());
    renderPhotos(filterIdToGetter[filterId](currentPhotos));
  });

  const onFiltersFormClick = (evt) => {
    const buttonElement = evt.target.closest('.img-filters__button');
    if (!buttonElement) {
      return;
    }

    changeActiveButton(buttonElement);
    renderFilteredPhotos(buttonElement.id);
  };

  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
