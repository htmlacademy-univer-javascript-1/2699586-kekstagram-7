import { getData, sendData } from './api.js';
import { renderPhotos } from './gallery.js';
import { initUploadForm, hideModal } from './form.js';
import { showAlert, showSuccessMessage, showErrorMessage } from './message.js';
import { initFilter, getFilteredPictures } from './filter.js';
import { debounce } from './util.js';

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
    const debouncedRenderPhotos = debounce(renderPhotos);
    initFilter(pictures, debouncedRenderPhotos);
    renderPhotos(getFilteredPictures());
  })
  .catch((err) => {
    showAlert(err.message);
  });
