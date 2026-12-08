import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { resetScale, resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadFile = document.querySelector('#upload-file');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = document.querySelector('#upload-cancel');
const submitButton = document.querySelector('#upload-submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

// @ts-ignore
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error'
});

// --- Валидация ---
const getHashtagsArray = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const validateHashtagFormat = (value) => {
  if (!value.trim()) {return true;}
  const regex = /^#[a-zа-яё0-9]{1,19}$/i;
  return getHashtagsArray(value).every((tag) => regex.test(tag));
};

const validateHashtagCount = (value) => {
  if (!value.trim()) {return true;}
  return getHashtagsArray(value).length <= 5;
};

const validateHashtagUniqueness = (value) => {
  if (!value.trim()) {return true;}
  const hashtags = getHashtagsArray(value);
  return new Set(hashtags).size === hashtags.length;
};

const validateDescription = (value) => value.length <= 140;

pristine.addValidator(hashtagsInput, validateHashtagFormat, 'Хэштег должен начинаться с #, содержать только буквы и цифры, быть до 20 символов.');
pristine.addValidator(hashtagsInput, validateHashtagCount, 'Нельзя указать больше пяти хэштегов.');
pristine.addValidator(hashtagsInput, validateHashtagUniqueness, 'Хэштеги не должны повторяться.');
pristine.addValidator(descriptionInput, validateDescription, 'Комментарий не может быть длиннее 140 символов.');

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

  uploadForm.reset();
  pristine.reset();
  resetScale();
  resetEffects();

  // Снимаем обработчики
  closeButton.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentKeydown);
}

function openForm() {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // Вешаем обработчики
  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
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

uploadFile.addEventListener('change', () => {
  const file = uploadFile.files[0];
  if (!file) {
    return;
  }

  const url = URL.createObjectURL(file);
  document.querySelector('.img-upload__preview img').src = url;
  document.querySelectorAll('.effects__preview').forEach((preview) => {
    preview.style.backgroundImage = `url(${url})`;
  });

  openForm();
});

resetEffects();

uploadForm.addEventListener('submit', onFormSubmit);
hashtagsInput.addEventListener('keydown', onInputKeydown);
descriptionInput.addEventListener('keydown', onInputKeydown);
