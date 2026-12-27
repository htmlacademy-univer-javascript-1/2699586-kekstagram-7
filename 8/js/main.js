import { generatePhotos } from './data.js';
import { renderPhotos } from './gallery.js';

renderPhotos(generatePhotos(25));
