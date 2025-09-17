const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

// Show navbar for mobile
if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.add('active');
    close.style.display = 'block';
    bar.style.display = 'none';
  });
}

// Hide navbar for mobile
if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
    close.style.display = 'none';
    bar.style.display = 'block';
  });
}

// Optional: Hide navbar when clicking outside (for better UX)
document.addEventListener('click', (e) => {
  if (
    nav.classList.contains('active') &&
    !nav.contains(e.target) &&
    e.target !== bar &&
    e.target !== close
  ) {
    nav.classList.remove('active');
    close.style.display = 'none';
    bar.style.display = 'block';
  }
});
