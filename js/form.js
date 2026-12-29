import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { resetScale, resetEffects } from './effects.js';
import { loadImage, resetImage } from './upload-image.js';
import { isEscapePressed } from './keyboard.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_REGEXP = new RegExp(`^#[a-zа-яё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'i');

const PRISTINE_CONFIG = {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error'
};

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadFileElement = uploadFormElement.querySelector('#upload-file');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const closeButtonElement = uploadFormElement.querySelector('#upload-cancel');
const submitButtonElement = uploadFormElement.querySelector('#upload-submit');
const hashtagsElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionElement = uploadFormElement.querySelector('.text__description');

const pristine = new Pristine(uploadFormElement, PRISTINE_CONFIG);

let abortController = null;

// --- Валидация ---
const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const checkFormat = (value) => getHashtags(value).every((hashtag) => HASHTAG_REGEXP.test(hashtag));

const checkCount = (value) => getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const checkUniqueness = (value) => {
  const hashtags = getHashtags(value);
  return new Set(hashtags).size === hashtags.length;
};

// Хэш-теги необязательны: пустое поле всегда валидно
const validateIfNotEmpty = (value, validate) => !value.trim() || validate(value);

pristine.addValidator(
  descriptionElement,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  `Комментарий не может быть длиннее ${MAX_DESCRIPTION_LENGTH} символов.`
);
pristine.addValidator(
  hashtagsElement,
  (value) => validateIfNotEmpty(value, checkFormat),
  `Хэштег должен начинаться с #, содержать только буквы и цифры, быть до ${MAX_HASHTAG_LENGTH} символов.`
);
pristine.addValidator(
  hashtagsElement,
  (value) => validateIfNotEmpty(value, checkCount),
  `Нельзя указать больше ${MAX_HASHTAGS_COUNT} хэштегов.`
);
pristine.addValidator(
  hashtagsElement,
  (value) => validateIfNotEmpty(value, checkUniqueness),
  'Хэштеги не должны повторяться.'
);

// --- Открытие и закрытие формы ---
const closeForm = () => {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  abortController.abort(); // снимает обработчики кнопки и документа

  uploadFormElement.reset();
  pristine.reset();
  resetScale();
  resetEffects();
  resetImage();
};

const onCloseButtonClick = () => {
  closeForm();
};

// Пока на экране сообщение об ошибке, Esc закрывает только его
const onDocumentKeydown = (evt) => {
  if (isEscapePressed(evt) && !document.querySelector('.error')) {
    closeForm();
  }
};

const openForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  abortController = new AbortController();
  const { signal } = abortController;
  closeButtonElement.addEventListener('click', onCloseButtonClick, { signal });
  document.addEventListener('keydown', onDocumentKeydown, { signal });
};

// Esc внутри полей ввода не закрывает форму
const stopEscapePropagation = (evt) => {
  if (isEscapePressed(evt)) {
    evt.stopPropagation();
  }
};

const onHashtagsKeydown = (evt) => {
  stopEscapePropagation(evt);
};

const onDescriptionKeydown = (evt) => {
  stopEscapePropagation(evt);
};

// --- Выбор файла и отправка ---
const onUploadFileChange = () => {
  const file = uploadFileElement.files[0];
  if (!file) {
    return;
  }

  if (!loadImage(file)) {
    uploadFileElement.value = '';
    showErrorMessage();
    return;
  }

  openForm();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButtonElement.disabled = true;

  sendData(new FormData(uploadFormElement))
    .then(() => {
      closeForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
};

uploadFileElement.addEventListener('change', onUploadFileChange);
uploadFormElement.addEventListener('submit', onFormSubmit);
hashtagsElement.addEventListener('keydown', onHashtagsKeydown);
descriptionElement.addEventListener('keydown', onDescriptionKeydown);

resetEffects();
