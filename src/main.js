import './styles/style.css';

// DOM Elements
const overlay = document.getElementById('overlay');
const menuBars = document.getElementById('menu-bars');
const nav1 = document.getElementById('nav-1');
const nav2 = document.getElementById('nav-2');
const nav3 = document.getElementById('nav-3');
const nav4 = document.getElementById('nav-4');
const nav5 = document.getElementById('nav-5');
const navItems = [nav1, nav2, nav3, nav4, nav5];

// Open / Close Navigator Overlay
function toggleNavigator() {
  menuBars.classList.toggle('change');

  const isOverlayOpened = overlay.classList.contains('overlay-open');
  overlay.classList.toggle('overlay-open', !isOverlayOpened);
  overlay.classList.toggle('overlay-close', isOverlayOpened);

  navItems.forEach((nav, i) => {
    const isNavOpened = nav.classList.contains(`nav-item-${i + 1}-open`);
    nav.classList.toggle(`nav-item-${i + 1}-open`, !isNavOpened);
    nav.classList.toggle(`nav-item-${i + 1}-close`, isNavOpened);
  });
}

// Event listners
menuBars.addEventListener('click', toggleNavigator);
navItems.forEach((nav) => {
  nav.addEventListener('click', toggleNavigator);
});
