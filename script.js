  function toggleNav(){
  const nav = document.querySelector('nav');
  if(nav.style.display === 'flex') nav.style.display = 'none';
  else nav.style.display = 'flex';
}

if (nav) {
  nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
}