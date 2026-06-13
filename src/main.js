import './styles/style.css';

// DOM Elements
const overlay = document.getElementById('overlay');
const menuBars = document.getElementById('menu-bars');
const nav1 = document.getElementById('nav-1');
const nav2 = document.getElementById('nav-2');
const nav3 = document.getElementById('nav-3');
const nav4 = document.getElementById('nav-4');
const nav5 = document.getElementById('nav-5');

// Open / Close Navigator Overlay
function toggleNavigator() {
  menuBars.classList.toggle('change');

  const isOverlayOpened = overlay.classList.contains('overlay-open');
  overlay.classList.toggle('overlay-open', !isOverlayOpened);
  overlay.classList.toggle('overlay-close', isOverlayOpened);

  const isNav1Opened = nav1.classList.contains('nav-item-1-open');
  nav1.classList.toggle('nav-item-1-open', !isNav1Opened);
  nav1.classList.toggle('nav-item-1-close', isNav1Opened);

  const isNav2Opened = nav2.classList.contains('nav-item-2-open');
  nav2.classList.toggle('nav-item-2-open', !isNav2Opened);
  nav2.classList.toggle('nav-item-2-close', isNav2Opened);

  const isNav3Opened = nav3.classList.contains('nav-item-3-open');
  nav3.classList.toggle('nav-item-3-open', !isNav3Opened);
  nav3.classList.toggle('nav-item-3-close', isNav3Opened);

  const isNav4Opened = nav4.classList.contains('nav-item-4-open');
  nav4.classList.toggle('nav-item-4-open', !isNav4Opened);
  nav4.classList.toggle('nav-item-4-close', isNav4Opened);

  const isNav5Opened = nav5.classList.contains('nav-item-5-open');
  nav5.classList.toggle('nav-item-5-open', !isNav5Opened);
  nav5.classList.toggle('nav-item-5-close', isNav5Opened);
}

// Event listners
menuBars.addEventListener('click', toggleNavigator);
nav1.addEventListener('click', toggleNavigator);
nav2.addEventListener('click', toggleNavigator);
nav3.addEventListener('click', toggleNavigator);
nav4.addEventListener('click', toggleNavigator);
nav5.addEventListener('click', toggleNavigator);
