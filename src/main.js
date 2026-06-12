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
  overlay.classList.toggle('overlay-open');
}

// Event listners
menuBars.addEventListener('click', toggleNavigator);
nav1.addEventListener('click', toggleNavigator);
nav2.addEventListener('click', toggleNavigator);
nav3.addEventListener('click', toggleNavigator);
nav4.addEventListener('click', toggleNavigator);
nav5.addEventListener('click', toggleNavigator);
