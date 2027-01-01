const start = document.getElementById('start-game');
const shell = document.getElementById('game-shell');
// A page in another language asks for the game in that language.
const game = () => `${shell.dataset.game || './game/index.html'}?build=${Date.now()}${shell.dataset.lang ? `&lang=${shell.dataset.lang}` : ''}`;
start.addEventListener('click', () => {
  // On a tablet or phone the game gets the whole page.
  if (matchMedia('(pointer: coarse)').matches) {
    location.href = game();
    return;
  }
  const frame = document.createElement('iframe');
  frame.src = game();
  frame.title = shell.dataset.title || 'Kill the Cat playable prototype';
  frame.allow = 'autoplay; fullscreen';
  frame.setAttribute('allowfullscreen', '');
  shell.replaceChildren(frame);
});

// A video only loads from YouTube once somebody presses play.
for (const film of document.querySelectorAll("a.film-frame")) {
  film.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const frame = document.createElement("div");
    frame.className = "film-frame";
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${film.dataset.video}?autoplay=1&rel=0`;
    player.title = film.getAttribute("aria-label");
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    frame.append(player);
    film.replaceWith(frame);
    player.focus();
  });
}

// The list of languages folds up again when somebody clicks elsewhere, or presses Escape.
const tongues = document.querySelector('.tongues');
document.addEventListener('click', (event) => { if (tongues && !tongues.contains(event.target)) tongues.open = false; });
document.addEventListener('keydown', (event) => { if (tongues && event.key === 'Escape') tongues.open = false; });
