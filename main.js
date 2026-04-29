$(document).ready(function(){

  $('.simple-slider-wrapper').slick({
    dots: true,
    arrows: false,
    autoplay: true
  });

  $('.simple-slider-wrapper').on('afterChange', function(){
    AOS.refresh();
  });

  AOS.init({
    duration: 1000,
    once: true
  });

  let lastScrollTop = 0;
  const navbar = document.querySelector('.nav-container');

  window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
      navbar.classList.remove('nav-visible');
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
      navbar.classList.add('nav-visible');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
 });
