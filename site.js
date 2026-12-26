const start = document.getElementById('start-game');
start.addEventListener('click', () => {
  // On a tablet or phone the game gets the whole page.
  if (matchMedia('(pointer: coarse)').matches) {
    location.href = `./game/index.html?build=${Date.now()}`;
    return;
  }
  const frame = document.createElement('iframe');
  frame.src = `./game/index.html?build=${Date.now()}`;
  frame.title = 'Kill the Cat playable prototype';
  frame.allow = 'autoplay; fullscreen';
  frame.setAttribute('allowfullscreen', '');
  document.getElementById('game-shell').replaceChildren(frame);
});
