(function () {
	'use strict';

	// --- Footer year ---------------------------------------------------------
	var yearEl = document.getElementById('year');
	if (yearEl) {
		yearEl.textContent = new Date().getFullYear();
	}

	// --- Mobile nav toggle ---------------------------------------------------
	var navBtn = document.getElementById('mobileNavToggle');
	var mobileNav = document.getElementById('mobileNav');
	if (navBtn && mobileNav) {
		navBtn.addEventListener('click', function () {
			var isOpen = !mobileNav.classList.contains('hidden');
			mobileNav.classList.toggle('hidden');
			navBtn.setAttribute('aria-expanded', String(!isOpen));
			navBtn.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
		});

		mobileNav.querySelectorAll('a[href^="#"]').forEach(function (link) {
			link.addEventListener('click', function () {
				mobileNav.classList.add('hidden');
				navBtn.setAttribute('aria-expanded', 'false');
				navBtn.setAttribute('aria-label', 'Open menu');
			});
		});
	}

	// --- Theme toggle (light/dark) ------------------------------------------
	var themeBtn = document.getElementById('themeToggle');
	if (themeBtn) {
		themeBtn.addEventListener('click', function () {
			var root = document.documentElement;
			var isDark = root.classList.toggle('dark');
			try {
				localStorage.setItem('theme', isDark ? 'dark' : 'light');
			} catch (e) { /* ignore */ }
		});
	}

	// --- Reveal-on-scroll using IntersectionObserver -------------------------
	var revealEls = document.querySelectorAll('.reveal');
	if ('IntersectionObserver' in window && revealEls.length) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

		revealEls.forEach(function (el) { io.observe(el); });
	} else {
		revealEls.forEach(function (el) { el.classList.add('is-visible'); });
	}
})();
