import { isEscapePressed } from './keyboard.js';

const MESSAGE_Z_INDEX = '100';

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');
const dataErrorTemplateElement = document.querySelector('#data-error').content.querySelector('.error');

const showMessage = (templateElement, blockClass) => {
  const messageElement = templateElement.cloneNode(true);
  const closeButtonElement = messageElement.querySelector(`.${blockClass}__button`);
  const abortController = new AbortController();

  messageElement.style.zIndex = MESSAGE_Z_INDEX;

  const closeMessage = () => {
    messageElement.remove();
    abortController.abort(); // снимает обработчик с document
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapePressed(evt)) {
      closeMessage();
    }
  };

  // Клик по подложке закрывает сообщение, клик внутри блока — нет
  const onMessageElementClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  const onCloseButtonClick = () => {
    closeMessage();
  };

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  messageElement.addEventListener('click', onMessageElementClick);
  document.addEventListener('keydown', onDocumentKeydown, { signal: abortController.signal });

  document.body.appendChild(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplateElement, 'success');
const showErrorMessage = () => showMessage(errorTemplateElement, 'error');
const showDataErrorMessage = () => showMessage(dataErrorTemplateElement, 'error');

export { showSuccessMessage, showErrorMessage, showDataErrorMessage };
