(() => {
    'use strict';
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
    const home = document.body.dataset.home === 'true';
    const sidebar = $('#sidebar');
    const toggle = $('[data-menu-toggle]');
    const backdrop = $('[data-nav-backdrop]');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const toast = $('[data-toast]');
    let toastTimer;
    let menuOpen = false;
    let previousBodyOverflow = '';

    function notify(message) {
        if (!toast) return;
        clearTimeout(toastTimer);
        toast.textContent = message;
        toast.hidden = false;
        toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
    }

    function setMenu(open, restoreFocus = true) {
        if (!sidebar || !toggle || !backdrop) return;
        open = open && !desktop.matches;
        if (open === menuOpen) return;
        menuOpen = open;
        sidebar.classList.toggle('hidden', !open);
        sidebar.classList.toggle('flex', open);
        backdrop.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        // Mobile navigation behaves as a modal drawer, not another page.
        if (open) {
            previousBodyOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            sidebar.setAttribute('role', 'dialog');
            sidebar.setAttribute('aria-modal', 'true');
            $('.page-shell').inert = true;
            $('[data-mobile-header]').inert = true;
            $('[data-menu-close]').focus();
        } else {
            document.body.style.overflow = previousBodyOverflow;
            sidebar.removeAttribute('role');
            sidebar.removeAttribute('aria-modal');
            $('.page-shell').inert = false;
            $('[data-mobile-header]').inert = false;
            if (restoreFocus && !desktop.matches) toggle.focus();
        }
    }

    toggle?.addEventListener('click', () => setMenu(!menuOpen));
    $('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
    backdrop?.addEventListener('click', () => setMenu(false));
    desktop.addEventListener('change', () => {
        if (!menuOpen) return;
        setMenu(false, false);
        // Keep focus in a visible place when switching from the mobile drawer.
        $('.nav-link', sidebar)?.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', event => {
        if (!menuOpen) return;
        if (event.key === 'Escape') { event.preventDefault(); setMenu(false); return; }
        if (event.key !== 'Tab') return;
        const items = $$('a[href],button:not(:disabled)', sidebar).filter(el => el.getClientRects().length);
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    });
    $$('#sidebar a').forEach(link => link.addEventListener('click', () => {
        if (menuOpen) setMenu(false, false);
        if (!home) return;
        const section = document.getElementById(link.dataset.section || 'home');
        // Give keyboard users a useful focus target after the drawer closes.
        if (section) {
            section.setAttribute('tabindex', '-1');
            requestAnimationFrame(() => section.focus({ preventScroll: true }));
        }
    }));

    // Update the rail as the user moves through the single scrolling page.
    if (home) {
        const links = $$('.nav-link');
        const sections = links.map(link => document.getElementById(link.dataset.section)).filter(Boolean);
        let scrollQueued = false;
        const updateNavigation = () => {
            scrollQueued = false;
            const threshold = window.innerHeight * 0.35;
            let active = sections[0]?.id;
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= threshold) active = section.id;
            }
            links.forEach(link => {
                if (link.dataset.section === active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        };
        window.addEventListener('scroll', () => {
            if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateNavigation); }
        }, { passive: true });
        window.addEventListener('resize', updateNavigation);
        updateNavigation();
    }

    // Share without opening an in-page popup or changing the layout.
    $('[data-share]')?.addEventListener('click', async () => {
        const url = location.href.split('#')[0];
        try {
            if (navigator.share) await navigator.share({ title: document.title, url });
            else if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(url);
                notify('Portfolio link copied.');
            } else notify('Copy the website address from your browser to share this portfolio.');
        } catch (error) {
            if (error.name !== 'AbortError') notify('Copy the website address from your browser to share this portfolio.');
        }
    });

    // Draft only. No network request and no local/session storage of form data.
    const form = $('#contact-form');
    form?.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const recipient = form.dataset.email?.trim();
        if (!recipient) { notify('Set contactEmail at the top of Pages/Index.cshtml first.'); return; }
        if ($('#Website', form)?.value.trim()) return;
        const name = $('#Input_Name', form).value.trim();
        const email = $('#Input_Email', form).value.trim();
        const subject = $('#Input_Subject', form).value.trim();
        const message = $('#Input_Message', form).value.trim();
        const fields = [
            [$('#Input_Name', form), name, 2],
            [$('#Input_Subject', form), subject, 3],
            [$('#Input_Message', form), message, 20]
        ];
        for (const [field, value, minimum] of fields) {
            field.setCustomValidity(value.length < minimum ? `Please enter at least ${minimum} characters, excluding extra spaces.` : '');
        }
        if (!form.reportValidity()) return;
        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        const link = $('[data-draft-link]', form);
        link.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent('Portfolio enquiry: ' + subject)}&body=${encodeURIComponent(body)}`;
        $('[data-contact-result]', form).hidden = false;
        link.focus();
    });
    $$('input,textarea', form || document).forEach(field => field.addEventListener('input', () => {
        field.setCustomValidity('');
        const result = form && $('[data-contact-result]', form);
        const draftLink = form && $('[data-draft-link]', form);
        if (result) result.hidden = true;
        if (draftLink) draftLink.removeAttribute('href');
    }));
})();
