// Adapted from https://github.com/bzamith/bzamith.github.io (MIT License, see LICENSE-theme)
(function () {
  'use strict';
  var navToggle = document.querySelector('.nav-toggle');
  var navigation = document.querySelector('.site-navigation');
  navToggle.addEventListener('click', function () {
    navToggle.setAttribute('aria-expanded', String(navigation.classList.toggle('open')));
  });
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
  document.addEventListener('click', function (event) {
    var link = event.target.closest('.topics-index a');
    if (link) document.getElementById(link.hash.slice(1)).open = true;
  });
}());
