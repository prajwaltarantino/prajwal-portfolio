(function () {
      // Work cards link directly to the supplied Instagram reels.

      // Navigation Drawer
      const navDrawer = document.getElementById('nav-drawer');
      document.getElementById('open-menu-btn')?.addEventListener('click', () => navDrawer?.showModal());
      document.getElementById('close-menu-btn')?.addEventListener('click', () => navDrawer?.close());
      document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', () => navDrawer.close());
      });

      // Action Dialog (Resume / Start a Project)
      const actionDialog = document.getElementById('action-dialog');
      const actionTitle = document.getElementById('action-dialog-title');
      const actionBody = document.getElementById('action-dialog-body');
      const actionCta = document.getElementById('action-dialog-cta');

      document.getElementById('open-project-modal-btn')?.addEventListener('click', () => {
        actionTitle.textContent = 'START A PROJECT';
        actionBody.innerHTML = 'Reach Prajwal directly at <strong class="text-ink">prjwallukose@gmail.com</strong> or <strong class="text-ink">+91 86182 41227</strong> to discuss your film, campaign, or editing brief.';
        actionCta.removeAttribute('download');
        actionCta.textContent = 'Email Prajwal';
        actionCta.href = 'mailto:prjwallukose@gmail.com';
        actionDialog.showModal();
      });

      document.getElementById('close-action-btn')?.addEventListener('click', () => actionDialog?.close());

      // Chapter Progress Indicator
      const chapters = document.querySelectorAll('[data-chapter]');
      const indicatorLabel = document.getElementById('chapter-indicator-label');
      const progressBar = document.getElementById('scroll-progress-bar');

      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(10, Math.round((scrollTop / docHeight) * 100))) : 14;
        if (progressBar) progressBar.style.width = pct + '%';

        chapters.forEach(sec => {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            if (indicatorLabel) indicatorLabel.textContent = sec.getAttribute('data-chapter');
          }
        });
      }, { passive: true });
    })();

/* LIVING COMIC BOOK — panel assembly, ink frames, halftone-to-photo and type reveal */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Retire the previous generic fade system so only the new comic interaction runs.
  document.querySelectorAll('.reveal-panel').forEach(element => element.classList.remove('reveal-panel', 'is-visible', 'is-hidden-reveal'));
  const panelSelectors = [
    '#work-grid .work-card',
    '#experience article',
    'main section .ink-panel',
    'main section .ink-panel-orange',
    'main section .ink-panel-interactive',
    'main section [class*="border-2"]'
  ];
  const panels = [...new Set(panelSelectors.flatMap(selector => [...document.querySelectorAll(selector)]))];

  // Add motion classes only to meaningful visual panels; content remains visible without JS.
  panels.forEach((panel, index) => {
    panel.classList.add('comic-reveal', 'comic-frame');
    panel.classList.remove('reveal-panel', 'is-hidden-reveal');
    const directions = ['comic-from-left', 'comic-from-right', 'comic-from-bottom', 'comic-from-top'];
    panel.classList.add(directions[index % directions.length]);
    panel.style.setProperty('--comic-delay', `${(index % 3) * 85}ms`);
  });

  // Animate chapter headings with a printed-ink wipe.
  document.querySelectorAll('main section h2, section h2').forEach((heading, index) => {
    heading.classList.add('comic-title');
    heading.style.transitionDelay = `${Math.min(index * 45, 180)}ms`;
  });

  // Wrap image containers so the halftone print resolves into the original photograph.
  document.querySelectorAll('section img').forEach(img => {
    const parent = img.parentElement;
    if (parent && !parent.classList.contains('comic-image-wrap')) {
      parent.classList.add('comic-image-wrap');
    }
  });

  const reveal = element => {
    element.classList.add('comic-in', 'is-visible');
    if (element.classList.contains('comic-title')) element.classList.add('comic-title-in');
    if (element.classList.contains('comic-image-wrap')) element.classList.add('comic-image-in');
    element.querySelectorAll('.comic-image-wrap').forEach(image => image.classList.add('comic-image-in'));
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.comic-reveal, .comic-title, .comic-image-wrap').forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -7% 0px'
  });

  document.querySelectorAll('.comic-reveal, .comic-title, .comic-image-wrap').forEach(element => {
    observer.observe(element);
  });

  // Never leave a section hidden if a browser throttles observers or the page is restored.
  window.setTimeout(() => {
    document.querySelectorAll('.comic-reveal, .comic-title, .comic-image-wrap').forEach(reveal);
  }, 6500);

  // No full-screen chapter transitions: keep movement local to the panels.

})();

// Resume action is intentionally a direct file download. It must never open a dialog.
    (() => {
      const resumeButton = document.getElementById('download-resume-btn');
      if (!resumeButton) return;
      resumeButton.addEventListener('click', (event) => {
        event.preventDefault();
        const downloadLink = document.createElement('a');
        downloadLink.href = './assets/Prajwal-Lukose-Resume.pdf';
        downloadLink.download = 'Prajwal-Lukose-Resume.pdf';
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
      });
    })();