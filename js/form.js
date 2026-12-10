import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { resetScale, resetEffects } from './effects.js';
import { loadImage } from './upload-image.js'; // Импортируем функцию для загрузки фото

// Находим элементы формы
const uploadForm = document.querySelector('.img-upload__form');
const uploadFile = document.querySelector('#upload-file');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = document.querySelector('#upload-cancel');
const submitButton = document.querySelector('#upload-submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const imagePreview = document.querySelector('.img-upload__preview img'); // Картинка-превью

// Настройка Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error'
});

// --- Валидация ---
const getHashtagsArray = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

// Если поле пустое, считаем его валидным. Если нет - запускаем переданную функцию
const validateIfNotEmpty = (value, validationFunction) => {
  if (!value.trim()) {return true;}
  return validationFunction(value);
};

const checkFormat = (value) => {
  const regex = /^#[a-zа-яё0-9]{1,19}$/i;
  return getHashtagsArray(value).every((tag) => regex.test(tag));
};

const checkCount = (value) => getHashtagsArray(value).length <= 5;

const checkUniqueness = (value) => {
  const hashtags = getHashtagsArray(value);
  return new Set(hashtags).size === hashtags.length;
};

// Регистрируем валидаторы, оборачивая наши проверки в хелпер
pristine.addValidator(
  descriptionInput,
  (value) => value.length <= 140,
  'Комментарий не может быть длиннее 140 символов.'
);
pristine.addValidator(hashtagsInput, (value) => validateIfNotEmpty(value, checkFormat), 'Хэштег должен начинаться с #, содержать только буквы и цифры, быть до 20 символов.');
pristine.addValidator(hashtagsInput, (value) => validateIfNotEmpty(value, checkCount), 'Нельзя указать больше пяти хэштегов.');
pristine.addValidator(hashtagsInput, (value) => validateIfNotEmpty(value, checkUniqueness), 'Хэштеги не должны повторяться.');

// --- Логика открытия/закрытия ---
function onCloseButtonClick() {
  closeForm();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !document.querySelector('.error')) {
    closeForm();
  }
}

// Запрет закрытия по Esc внутри полей ввода
function onInputKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
}

function closeForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Сброс формы и валидации
  uploadForm.reset();
  pristine.reset();
  resetScale();
  resetEffects();

  // Возвращаем картинку-заглушку
  imagePreview.src = 'img/upload-default-image.jpg';
  document.querySelectorAll('.effects__preview').forEach((preview) => {
    preview.style.backgroundImage = '';
  });
  // Снимаем обработчики
  closeButton.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentKeydown);
}

function openForm() {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // Обработчики
  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
}

// --- Обработка выбора файла ---
function onUploadFileChange() {
  const file = uploadFile.files[0];
  if (!file) {
    return;
  }

  if (!loadImage(file)) {
    uploadFile.value = ''; // сбрасываем неподходящий файл
    showErrorMessage();    // «Ошибка загрузки файла»
    return;
  }

  openForm();
}

// --- Отправка формы ---
function onFormSubmit(evt) {
  evt.preventDefault();

  const isValid = pristine.validate();

  if (isValid) {
    submitButton.disabled = true;
    const formData = new FormData(uploadForm);

    sendData(formData)
      .then(() => {
        closeForm();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  }
}

// --- Слушатели событий ---
uploadFile.addEventListener('change', onUploadFileChange);
uploadForm.addEventListener('submit', onFormSubmit);
hashtagsInput.addEventListener('keydown', onInputKeydown);
descriptionInput.addEventListener('keydown', onInputKeydown);

resetEffects();
