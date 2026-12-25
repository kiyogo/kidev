document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');

  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      menu.classList.toggle('is-open');
      menu.classList.toggle('is-active');
      menuToggle.classList.toggle('is-open');
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open', 'is-active');
        menuToggle.classList.remove('is-open');
      });
    });
  }

  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');

    if (!buttons.length || !panels.length) {
      return;
    }

    const activate = (target) => {
      buttons.forEach((button) => {
        button.classList.toggle('active', button.dataset.tabTarget === target);
      });

      panels.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.tabPanel === target);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => activate(button.dataset.tabTarget));
    });

    const activeButton = group.querySelector('[data-tab-target].active') || buttons[0];
    activate(activeButton.dataset.tabTarget);
  });

  document.querySelectorAll('[data-remove-closest]').forEach((button) => {
    button.addEventListener('click', () => {
      const selector = button.getAttribute('data-remove-closest');
      const target = button.closest(selector);

      if (target) {
        target.remove();
      }
    });
  });

  document.querySelectorAll('[data-preview-input]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const previewSelector = input.getAttribute('data-preview-target');
      const preview = previewSelector ? document.querySelector(previewSelector) : null;
      const file = event.target.files && event.target.files[0];

      if (!preview || !file || !file.type.startsWith('image/')) {
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (preview.tagName === 'IMG') {
          preview.src = reader.result;
        } else {
          preview.style.backgroundImage = `url("${reader.result}")`;
          preview.innerHTML = '';
        }
      };
      reader.readAsDataURL(file);
    });
  });

  if (window.AOS) {
    window.AOS.init({
      duration: 500,
      once: true,
      offset: 24,
    });
  }
});
