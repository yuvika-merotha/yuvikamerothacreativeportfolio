// Yuvika Merotha — Portfolio
// Two small jobs: (1) the progress line under the nav, (2) the endless photo strip.

// 1. Progress line --------------------------------------------------
// Works out how far down the page you are (0 = top, 1 = bottom) and hands
// that number to the CSS, which stretches the pink line to match.
const root = document.documentElement;

function updateProgress() {
  const scrollableHeight = root.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(1, window.scrollY / scrollableHeight) : 0;
  root.style.setProperty('--scroll-progress', progress);
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// 2. Endless photo strip --------------------------------------------
// The CSS slides the strip left forever. Copying the photos once means
// the second half looks exactly like the first, so the loop never has a gap.
const track = document.querySelector('.photo-strip-track');
track.innerHTML += track.innerHTML;
