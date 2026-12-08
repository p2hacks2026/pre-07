self.addEventListener('install', (event) => {
  console.log('Service Worker インストール完了');
});

self.addEventListener('fetch', (event) => {
});

const stage = document.getElementById('stage');

function openDoor() {
  if (stage.classList.contains('open')) return;
  stage.classList.add('open');
  stage.setAttribute('aria-label', 'ドアが開きました');
}

// ドアが開ききったら、すぐに消えていく
stage.querySelector('.door').addEventListener('transitionend', e => {
  if (e.propertyName === 'transform' && stage.classList.contains('open')) {
    stage.classList.add('gone');
  }
});

stage.addEventListener('click', openDoor);
stage.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoor(); }
});