const imagePreview = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp']; // Разрешенные форматы

const loadImage = (file) => {
  // Проверяем, что выбранный файл — это картинка
  const matches = FILE_TYPES.some((type) => file.type === type);

  if (matches) {
    // Создаем объект FileReader, который прочитает файл
    const reader = new FileReader();

    // Когда файл будет прочитан, выполнится этот код
    reader.addEventListener('load', () => {
      imagePreview.src = reader.result;
      effectsPreviews.forEach((preview) => {
        preview.style.backgroundImage = `url(${reader.result})`;
      });
    });

    // Запускаем чтение файла
    reader.readAsDataURL(file);
  }
};

export { loadImage };
