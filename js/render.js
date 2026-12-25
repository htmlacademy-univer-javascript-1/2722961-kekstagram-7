import { openBigPicture } from './big-picture.js';

const picturesElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);
  const imageElement = pictureElement.querySelector('.picture__img');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };

  pictureElement.addEventListener('click', onPictureClick);

  return pictureElement;
};

const renderPictures = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.appendChild(createPictureElement(photo));
  });

  picturesElement.appendChild(fragment);
};

export { renderPictures };
