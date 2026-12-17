// Main JavaScript for Kalpavriksh NGO Website

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Drawer Navigation Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  function openMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.add('active');
      document.body.classList.add('overflow-hidden');
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }

  function closeMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileMenu && mobileMenu.classList.contains('active')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMobileMenu();
    });
  }

  // Close when clicking directly on backdrop
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  // Desktop Navigation Dropdowns (Click + Hover support)
  const desktopDropdownGroups = document.querySelectorAll('header nav .group');

  function closeAllDesktopDropdowns(exceptGroup = null) {
    desktopDropdownGroups.forEach(group => {
      if (group !== exceptGroup) {
        group.classList.remove('open');
        const menu = group.querySelector('.dropdown-menu');
        const btn = group.querySelector('button');
        if (menu) menu.classList.remove('active');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  desktopDropdownGroups.forEach(group => {
    const btn = group.querySelector('button');
    const menu = group.querySelector('.dropdown-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = menu.classList.contains('active') || group.classList.contains('open');
      closeAllDesktopDropdowns(isOpen ? null : group);
      if (!isOpen) {
        group.classList.add('open');
        menu.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        group.classList.remove('open');
        menu.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('header nav .group')) {
      closeAllDesktopDropdowns();
    }
  });

  // Close when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDesktopDropdowns();
      if (mobileMenu && mobileMenu.classList.contains('active')) {
        closeMobileMenu();
      }
      if (modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
    }
  });

  // Auto-close mobile drawer when tapping any navigation link
  const mobileNavLinks = mobileMenu ? mobileMenu.querySelectorAll('a[href]') : [];
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Mobile submenu accordions (Brands & Core Initiatives)
  const mobileDropdowns = document.querySelectorAll('.mobile-dropdown-btn');
  mobileDropdowns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.mobile-chevron');
      if (content) {
        content.classList.toggle('hidden');
      }
      if (icon) {
        icon.classList.toggle('rotate-180');
      }
    });
  });

  // Modal open/close for partnership dialog
  const modal = document.getElementById('partner-modal');
  const openModalBtns = document.querySelectorAll('.open-partner-modal');
  const closeModalBtns = document.querySelectorAll('.close-partner-modal');

  function openModal() {
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
      closeMobileMenu(); // close mobile menu if opened from inside it
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Contact form submission to mailto / WhatsApp
  const contactForms = document.querySelectorAll('.partnership-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]')?.value || '';
      const org = form.querySelector('[name="organization"]')?.value || '';
      const email = form.querySelector('[name="email"]')?.value || '';
      const phone = form.querySelector('[name="phone"]')?.value || '';
      const location = form.querySelector('[name="location"]')?.value || '';
      const vertical = form.querySelector('[name="vertical"]')?.value || 'General CSR Enquiry';
      const message = form.querySelector('[name="message"]')?.value || '';

      const submitType = e.submitter?.getAttribute('data-type') || 'email';

      if (submitType === 'whatsapp') {
        const lines = [
          '*New Enquiry - Kalpavriksh*',
          `*Name:* ${name}`,
          org ? `*Organization:* ${org}` : '',
          email ? `*Email:* ${email}` : '',
          phone ? `*Phone / Mobile:* ${phone}` : '',
          location ? `*Village / District:* ${location}` : '',
          `*Vertical / Intent:* ${vertical}`,
          message ? `*Message:* ${message}` : ''
        ].filter(Boolean).join('\n');
        const waUrl = `https://wa.me/917873112221?text=${encodeURIComponent(lines)}`;
        window.open(waUrl, '_blank');
      } else {
        const subject = `Kalpavriksh Enquiry: ${org || name} - ${vertical}`;
        const bodyLines = [
          `Full Name: ${name}`,
          org ? `Organization: ${org}` : '',
          email ? `Email: ${email}` : '',
          phone ? `Phone / Mobile: ${phone}` : '',
          location ? `Village / District: ${location}` : '',
          `Vertical / Intent: ${vertical}`,
          message ? `\nBrief / Message:\n${message}` : ''
        ].filter(Boolean).join('\n');
        const mailtoUrl = `mailto:business@kalpavrikshfoundation.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
        window.location.href = mailtoUrl;
      }
    });
  });

  // Re-initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
