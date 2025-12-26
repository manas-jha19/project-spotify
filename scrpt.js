// script.js - basic interactivity for the existing index.html
document.addEventListener('DOMContentLoaded', () => {
  // Toggle forward/backward visibility for small screens
  const a2 = document.querySelector('.a2');
  const a1 = document.querySelector('.a1');

  // Simulate enabling forward button when a1 clicked (example)
  if (a1 && a2) {
    a1.addEventListener('click', () => {
      a2.classList.toggle('hide');
    });
    a2.addEventListener('click', () => {
      a1.classList.toggle('hide');
    });
  }

  // Simulated player progress control
  const progress = document.querySelector('.progress-bar');
  const curr = document.querySelector('.currunt');
  const tot = document.querySelector('.tot');
  let duration = 220; // 3:40 in seconds as in markup

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  if (progress) {
    progress.max = duration;
    progress.value = 0;
    if (tot) tot.textContent = formatTime(duration);

    // Dragging updates current time immediately
    progress.addEventListener('input', (e) => {
      if (curr) curr.textContent = formatTime(e.target.value);
    });

    // Simulate play when clicking on large play control (p3 selector)
    const playBtn = document.querySelector('.p3');
    let playing = false;
    let playInterval = null;

    function startSim() {
      if (playInterval) clearInterval(playInterval);
      playInterval = setInterval(() => {
        if (progress.value < duration) {
          progress.value = Number(progress.value) + 1;
          if (curr) curr.textContent = formatTime(progress.value);
        } else {
          clearInterval(playInterval);
          playing = false;
        }
      }, 1000);
    }

    if (playBtn) {
      playBtn.style.cursor = 'pointer';
      playBtn.addEventListener('click', () => {
        playing = !playing;
        if (playing) {
          startSim();
          playBtn.style.opacity = '1';
        } else {
          if (playInterval) clearInterval(playInterval);
          playBtn.style.opacity = '0.7';
        }
      });
    }
  }

  // Responsive: toggle sidebar on narrow screens
  const sidebar = document.querySelector('.sidebar');
  const toggleUser = document.querySelector('.nav-bar .user');
  if (toggleUser && sidebar) {
    toggleUser.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }

  // Accessibility: make card elements keyboard focusable and clickable
  document.querySelectorAll('.card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') card.click();
    });
    card.addEventListener('click', () => {
      card.classList.add('selected');
      setTimeout(() => card.classList.remove('selected'), 300);
    });
  });

});
