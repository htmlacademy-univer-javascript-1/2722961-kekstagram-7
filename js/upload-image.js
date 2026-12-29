const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const DEFAULT_IMAGE_SRC = 'img/upload-default-image.jpg';

const uploadFormElement = document.querySelector('.img-upload__form');
const imagePreviewElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewElements = uploadFormElement.querySelectorAll('.effects__preview');

let currentUrl = null;

const revokeCurrentUrl = () => {
  if (currentUrl) {
    URL.revokeObjectURL(currentUrl);
    currentUrl = null;
  }
};

// Возвращает true, если файл подошёл и показан в превью
const loadImage = (file) => {
  if (!FILE_TYPES.includes(file.type)) {
    return false;
  }

  revokeCurrentUrl();
  currentUrl = URL.createObjectURL(file);

  imagePreviewElement.src = currentUrl;
  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url(${currentUrl})`;
  });

  return true;
};

// Возвращает превью и миниатюры эффектов к картинке-заглушке
const resetImage = () => {
  revokeCurrentUrl();

  imagePreviewElement.src = DEFAULT_IMAGE_SRC;
  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

export { loadImage, resetImage };
