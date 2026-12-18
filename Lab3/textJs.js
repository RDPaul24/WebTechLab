const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {
  header.innerHTML = '<img src="3.jpg" alt="Banner" />';
  title.innerHTML = 'Software Engineer & Developer';
  excerpt.innerHTML = 'Adept in various programming languages. Senior developer working in google.';
  profile_img.innerHTML = '<img src="prof.jpg" alt="Profile" />';
  name.innerHTML = 'Rajdeep Paul';
  date.innerHTML = 'Dec 18, 2026';

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}
