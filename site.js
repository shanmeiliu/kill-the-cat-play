const start = document.getElementById('start-game');
start.addEventListener('click', () => {
  const frame = document.createElement('iframe');
  frame.src = `./game/index.html?build=${Date.now()}`;
  frame.title = 'Kill the Cat playable prototype';
  frame.allow = 'autoplay; fullscreen';
  frame.setAttribute('allowfullscreen', '');
  document.getElementById('game-shell').replaceChildren(frame);
});
