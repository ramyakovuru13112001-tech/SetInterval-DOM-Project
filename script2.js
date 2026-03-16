var progress = document.querySelector('.progress');
var button = document.querySelector('button');

var a = 0;
var interval;

button.addEventListener('click', function () {
  if (interval) return;

  interval = setInterval(function () {

    if (a >= 100) {
      clearInterval(interval);
      interval = null;
      button.innerHTML = 'Completed';
      progress.style.display = "none";
    } else {
      a++;
      progress.style.width = a + '%';
      progress.innerHTML = a + "%";
      progress.style.backgroundColor = 'green';
      button.innerHTML = 'Downloading ';
    }

  }, 500);
});
