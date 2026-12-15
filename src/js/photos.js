const PHOTOS = {"katie": "@img:photos/katie.jpg", "maebry": "@img:photos/maebry.jpg", "asher": "@img:photos/asher.jpg", "lillia": "@img:photos/lillia.jpg", "austin-david": "@img:photos/austin-david.jpg"};
const PHOTOS_SQ = {"katie": "@img:photos/katie-circle.jpg", "maebry": "@img:photos/maebry-circle.jpg", "asher": "@img:photos/asher-circle.jpg", "lillia": "@img:photos/lillia-circle.jpg", "austin-david": "@img:photos/austin-david-circle.jpg"};
// Headshots: team row avatars and person hero
function applyPhotos() {
  document.querySelectorAll('a.person[href^="#team/"]').forEach(a => {
    const k = a.getAttribute('href').split('/')[1], av = a.querySelector('.avatar');
    if (PHOTOS[k] && av && !av.querySelector('img')) { av.innerHTML = `<img src="${PHOTOS_SQ[k]}" alt="">`; av.classList.add('has-photo'); }
  });
}

(function () {
  document.querySelectorAll('.built-by a.chip[href^="#team/"]').forEach(a => {
    const k = a.getAttribute('href').split('/')[1];
    if (PHOTOS_SQ[k] && !a.querySelector('img')) { const i = new Image(); i.src = PHOTOS_SQ[k]; i.alt = ''; a.prepend(i); a.classList.add('with-face'); }
  });
})();
