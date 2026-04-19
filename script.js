document.addEventListener('DOMContentLoaded', function () {

  const projects = document.querySelectorAll('.project');
  const descBox = document.querySelector('.description');

  projects.forEach(function (p) {

    p.addEventListener('click', function () {

      const title = p.getAttribute('data-title');
      const time = p.getAttribute('data-time');
      const desc = p.getAttribute('data-desc');

      descBox.innerHTML =
        "<b>" + title + "</b><br><br>" +
        "<span class='time'>⏱ Durata: " + time + "</span><br><br>" +
        desc;

      descBox.style.display = "block";

      projects.forEach(x => x.classList.remove('active'));
      p.classList.add('active');

    });

  });

});