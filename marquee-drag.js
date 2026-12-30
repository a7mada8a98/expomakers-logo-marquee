/* Style 6 — swipeable partner row.
   The CSS drift is replaced by a JS transform so the row can be dragged
   without jumping. Drag either way, let go, and the drift picks up again
   after two seconds from exactly where it was left. */

(function () {
  'use strict';

  var sec = document.querySelector('.pm--cards-link');
  if (!sec) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var viewport = sec.querySelector('.pm__viewport');
  var track = sec.querySelector('.pm__track');
  var set = sec.querySelector('.pm__set');
  if (!viewport || !track || !set) return;

  var DURATION_MS = 70000;   /* one full set, the pace of the CSS drift */
  var HOLD_MS = 2000;        /* pause after a swipe before drift resumes */
  var DRAG_SLOP = 8;         /* px of movement that counts as a drag, not a click */

  var setW = 1, speed = 0;
  var offset = 0;
  var dragging = false, hovering = false, hoverMuted = false;
  var startX = 0, startOffset = 0, moved = 0;
  var holdUntil = 0, suppressClick = false;

  function measure() {
    var w = set.getBoundingClientRect().width;
    if (w > 1) {
      setW = w;
      speed = setW / (DURATION_MS / 1000);
    }
  }

  function wrap(v) {
    return ((v % setW) + setW) % setW;
  }

  function render() {
    track.style.transform = 'translate3d(' + (-offset).toFixed(2) + 'px,0,0)';
  }

  measure();
  render();
  sec.classList.add('js-drag');

  window.addEventListener('load', measure);
  window.addEventListener('resize', measure);

  var last = performance.now();
  function frame(now) {
    var dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 0.25;

    var paused = dragging || (hovering && !hoverMuted) || now < holdUntil;
    if (!paused) {
      offset = wrap(offset + speed * dt);
      render();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  viewport.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    moved = 0;
    startX = e.clientX;
    startOffset = offset;
    suppressClick = false;
    viewport.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > moved) moved = Math.abs(dx);
    offset = wrap(startOffset - dx);
    render();
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove('is-dragging');
    if (moved > DRAG_SLOP) {
      holdUntil = performance.now() + HOLD_MS;
      suppressClick = true;
      hoverMuted = true;      /* a deliberate swipe resumes even under the cursor */
    } else {
      holdUntil = 0;
    }
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* a drag must not also fire the logo link */
  viewport.addEventListener('click', function (e) {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }
  }, true);

  sec.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse') hovering = true;
  });
  sec.addEventListener('pointerleave', function (e) {
    if (e.pointerType === 'mouse') {
      hovering = false;
      hoverMuted = false;
    }
  });
  sec.addEventListener('focusin', function () { hovering = true; });
  sec.addEventListener('focusout', function () { hovering = false; });
})();
