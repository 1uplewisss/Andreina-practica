
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');

    function openMenu(){
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      hamburgerBtn.setAttribute('aria-expanded','true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu(){
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburgerBtn.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    }

    hamburgerBtn.addEventListener('click', openMenu);
    mobileCloseBtn.addEventListener('click', closeMenu);

     mobileMenu.addEventListener('click', (e) => {
      if(e.target === mobileMenu) closeMenu();
    });


    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });