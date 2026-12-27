import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;

const bigPhotoElement = document.querySelector('.big-picture');
const bigPhotoImgElement = bigPhotoElement.querySelector('.big-picture__img img');
const bigPhotoCloseElement = bigPhotoElement.querySelector('.big-picture__cancel');
const socialCaptionElement = bigPhotoElement.querySelector('.social__caption');
const socialCommentsElement = bigPhotoElement.querySelector('.social__comments');
const socialCommentCountElement = bigPhotoElement.querySelector('.social__comment-count');
const likesCountElement = bigPhotoElement.querySelector('.likes-count');
const commentsLoaderElement = bigPhotoElement.querySelector('.comments-loader');

let commentsShown = 0;
let comments = [];

const createComment = ({ avatar, name, message }) => {
  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = 35;
  avatarElement.height = 35;

  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentElement.append(avatarElement, textElement);
  return commentElement;
};

const renderComments = () => {
  commentsShown += COMMENTS_PER_PORTION;

  if (commentsShown >= comments.length) {
    commentsLoaderElement.classList.add('hidden');
    commentsShown = comments.length;
  } else {
    commentsLoaderElement.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < commentsShown; i++) {
    const commentElement = createComment(comments[i]);
    fragment.append(commentElement);
  }

  socialCommentsElement.innerHTML = '';
  socialCommentsElement.append(fragment);
  socialCommentCountElement.innerHTML = `${commentsShown} из <span class="comments-count">${comments.length}</span> комментариев`;
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPhoto();
  }
};

const onCommentsLoaderClick = () => renderComments();

function closeBigPhoto() {
  bigPhotoElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  commentsShown = 0;
}

bigPhotoCloseElement.addEventListener('click', closeBigPhoto);
commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);

const openBigPhoto = (data) => {
  bigPhotoElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  socialCommentCountElement.classList.remove('hidden');
  document.addEventListener('keydown', onDocumentKeydown);

  socialCaptionElement.textContent = data.description;
  bigPhotoImgElement.src = data.url;
  bigPhotoImgElement.alt = data.description;
  likesCountElement.textContent = data.likes;

  comments = data.comments;
  if (comments.length > 0) {
    renderComments();
  } else {
    socialCommentsElement.innerHTML = '';
    commentsLoaderElement.classList.add('hidden');
    socialCommentCountElement.innerHTML = '0 из <span class="comments-count">0</span> комментариев';
  }
};

export { openBigPhoto };
