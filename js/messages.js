const showMessage = (templateId, blockClass) => {
  const template = document.querySelector(`#${templateId}`).content.querySelector(`.${blockClass}`);
  const messageElement = template.cloneNode(true);
  document.body.appendChild(messageElement);
  messageElement.style.zIndex = '100';

  // Элемент, на который мы кликаем
  const closeButton = messageElement.querySelector(`.${blockClass}__button`);

  // Обработчик для кнопки закрытия
  function onCloseButtonClick() {
    closeMessage();
  }

  // Обработчик для нажатия клавиши Esc.
  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      closeMessage();
    }
  }

  // Обработчик для клика по фону
  function onMessageElementClick(evt) {
    // Если кликнули именно по фону, а не по самому окну внутри
    if (evt.target === messageElement) {
      closeMessage();
    }
  }

  // Сама функция закрытия
  function closeMessage() {
    messageElement.remove();

    closeButton.removeEventListener('click', onCloseButtonClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    messageElement.removeEventListener('click', onMessageElementClick);
  }

  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  messageElement.addEventListener('click', onMessageElementClick);
};

const showSuccessMessage = () => showMessage('success', 'success');
const showErrorMessage = () => showMessage('error', 'error');
const showDataErrorMessage = () => showMessage('data-error', 'error');
export { showSuccessMessage, showErrorMessage, showDataErrorMessage };
