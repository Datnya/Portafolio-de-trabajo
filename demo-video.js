(function () {
  'use strict';

  var container = document.getElementById('demoVideo');
  var video = document.getElementById('demoPlayer');
  var play = document.getElementById('demoPlay');
  if (!container || !video || !play) return;

  container.classList.add('is-ready');
  play.addEventListener('click', function () {
    var started = video.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function () { video.controls = true; });
    }
  });
  video.addEventListener('play', function () { play.hidden = true; });
})();
