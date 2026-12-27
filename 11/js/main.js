import { getData, sendData } from './api.js';
import { renderPhotos } from './gallery.js';
import { initUploadForm, hideModal } from './form.js';
import { showAlert, showSuccessMessage, showErrorMessage } from './message.js';

const onFormSubmit = (data) => sendData(data)
  .then(() => {
    hideModal();
    showSuccessMessage();
  })
  .catch(() => {
    showErrorMessage();
  });

initUploadForm(onFormSubmit);

getData()
  .then((pictures) => {
    renderPhotos(pictures);
  })
  .catch((err) => {
    showAlert(err.message);
  });
