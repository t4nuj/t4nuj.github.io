(function terminal_banner_animation() {
    var typedEl = document.getElementById('terminal-typed');
    var cursorEl = document.getElementById('cursor');
    if (!typedEl || !cursorEl) return;

    var targetText = typedEl.textContent || './tanuj';

    // Respect reduced motion preference
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    // Skip on back/forward navigation
    var navEntry = window.performance && window.performance.getEntriesByType
        ? window.performance.getEntriesByType('navigation')[0]
        : null;
    if (navEntry && navEntry.type === 'back_forward') {
        return;
    }

    // Skip if already played in this tab session
    try {
        if (window.sessionStorage.getItem('terminalAnimated')) {
            return;
        }
    } catch (err) {
    }

    // Clear text and show blinking cursor while waiting for window.onload
    typedEl.textContent = '';
    cursorEl.classList.remove('cursor-hidden');
    cursorEl.classList.add('cursor-blink');

    function startTyping() {
        try {
            window.sessionStorage.setItem('terminalAnimated', '1');
        } catch (err) {
        }

        cursorEl.classList.remove('cursor-blink');
        var i = 0;

        function step() {
            if (i < targetText.length) {
                i++;
                typedEl.textContent = targetText.slice(0, i);
                setTimeout(step, 110);
            } else {
                // Brief blink after finishing, then fade cursor out
                cursorEl.classList.add('cursor-blink');
                setTimeout(function () {
                    cursorEl.classList.remove('cursor-blink');
                    cursorEl.classList.add('cursor-hidden');
                }, 1200);
            }
        }

        step();
    }

    function scheduleTyping() {
        setTimeout(startTyping, 1500);
    }

    if (document.readyState === 'complete') {
        scheduleTyping();
    } else {
        window.addEventListener('load', scheduleTyping, { once: true });
    }
})();
