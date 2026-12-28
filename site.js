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

// The video only loads from YouTube once somebody presses play.
const film = document.getElementById("film");
film.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const frame = document.createElement("div");
  frame.className = "film-frame";
  const player = document.createElement("iframe");
  player.src = "https://www.youtube-nocookie.com/embed/ljwkfRt6yXc?autoplay=1&rel=0";
  player.title = "The fight in Kill the Cat";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  frame.append(player);
  film.replaceWith(frame);
  player.focus();
});
