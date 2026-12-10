// Находим картинку в форме и миниатюры эффектов
const imagePreview = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp']; // Разрешённые форматы

// Возвращает true, если файл подошёл и начал загружаться, иначе false
const loadImage = (file) => {
  const matches = FILE_TYPES.some((type) => file.type === type);

  if (!matches) {
    return false;
  }

  const reader = new FileReader();

  reader.addEventListener('load', () => {
    // Большое превью
    imagePreview.src = reader.result;

    // Миниатюры эффектов
    effectsPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${reader.result})`;
    });
  });

  reader.readAsDataURL(file);
  return true;
};

export { loadImage };
