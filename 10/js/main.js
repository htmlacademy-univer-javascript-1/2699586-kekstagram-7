import { generatePhotos } from './data.js';
import { renderPhotos } from './gallery.js';
import './form.js';

renderPhotos(generatePhotos(25));
