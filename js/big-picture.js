import { isEscapePressed } from './keyboard.js';

const COMMENTS_PER_PAGE = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const imageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentsElement = bigPictureElement.querySelector('.social__comments');
const shownCountElement = bigPictureElement.querySelector('.comments-shown');
const totalCountElement = bigPictureElement.querySelector('.comments-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;
let abortController = null;

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.append(avatarElement, textElement);
  return commentElement;
};

// Показывает следующую порцию комментариев и обновляет счётчик
const renderNextComments = () => {
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PAGE);
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsElement.appendChild(fragment);
  shownCommentsCount += nextComments.length;
  shownCountElement.textContent = shownCommentsCount;

  commentsLoaderElement.classList.toggle('hidden', shownCommentsCount >= currentComments.length);
};

const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  commentsElement.replaceChildren();
  abortController.abort(); // снимает все обработчики открытого окна
};

const onCloseButtonClick = () => {
  closeBigPicture();
};

const onDocumentKeydown = (evt) => {
  if (isEscapePressed(evt)) {
    closeBigPicture();
  }
};

const onCommentsLoaderClick = () => {
  renderNextComments();
};

const openBigPicture = (photo) => {
  imageElement.src = photo.url;
  likesCountElement.textContent = photo.likes;
  captionElement.textContent = photo.description;
  totalCountElement.textContent = photo.comments.length;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsElement.replaceChildren();

  renderNextComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  abortController = new AbortController();
  const { signal } = abortController;
  closeButtonElement.addEventListener('click', onCloseButtonClick, { signal });
  document.addEventListener('keydown', onDocumentKeydown, { signal });
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick, { signal });
};

export { openBigPicture };
