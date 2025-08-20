// Minimal jQuery interactions: mobile nav toggle, smooth scroll, reveal on scroll
$(function() {
  // Mobile nav toggle
  $('.nav-toggle').on('click', function(){
    const expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    $('.site-nav').slideToggle(160);
  });

  // Close nav on link click (mobile)
  $('.site-nav a').on('click', function(){
    if (window.innerWidth <= 840) {
      $('.site-nav').slideUp(140);
      $('.nav-toggle').attr('aria-expanded', 'false');
    }
  });

  // Smooth scroll for hash links
  $('a[href^="#"]').on('click', function(e){
    const id = $(this).attr('href');
    if (id.length > 1) {
      e.preventDefault();
      const $target = $(id);
      if ($target.length) {
        $('html, body').animate({ scrollTop: $target.offset().top - 56 }, 420);
      }
    }
  });

  // Reveal on scroll
  function revealOnScroll(){
    const winTop = $(window).scrollTop();
    const winH = $(window).height();
    $('.reveal').each(function(){
      const $el = $(this);
      const offsetTop = $el.offset().top;
      if (winTop + winH > offsetTop + 40) {
        $el.addClass('visible');
      }
    });
  }
  $(window).on('scroll resize', revealOnScroll);
  revealOnScroll(); // initial

  // Year in footer
  $('#year').text(new Date().getFullYear());
});
