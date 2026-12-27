// Trusted, same-origin static demos only. The poster link works without JavaScript.
for (const player of document.querySelectorAll('demo-player')) {
	const src = player.getAttribute('src');
	const fallback = player.querySelector('a');
	if (!fallback || !/^\/demos\/[a-z0-9-]+\/$/.test(src)) continue;

	const button = document.createElement('button');
	button.type = 'button';
	const label = document.createElement('span');
	label.textContent = '▶  Play demo';
	button.setAttribute('aria-label', 'Play demo — ' + player.title);
	button.append(...fallback.childNodes, label);
	const status = document.createElement('span');
	status.setAttribute('role', 'status');
	fallback.replaceWith(button, status);

	button.onclick = () => {
		if (player.querySelector('iframe')) return;
		const frame = document.createElement('iframe');
		frame.title = player.title;
		frame.allowFullscreen = true;
		frame.inert = true;
		frame.src = src;
		button.setAttribute('aria-disabled', 'true');
		label.textContent = 'Loading…';
		status.textContent = 'Loading ' + player.title;

		function failed() {
			clearTimeout(timeout);
			frame.remove();
			button.inert = false;
			button.removeAttribute('aria-disabled');
			label.textContent = '↻  Retry demo';
			button.setAttribute('aria-label', 'Retry demo — ' + player.title);
			status.textContent = 'Demo unavailable. Check your connection or try another browser.';
		}

		function ready() {
			clearTimeout(timeout);
			// Let the frame paint underneath the poster before revealing it.
			requestAnimationFrame(() => requestAnimationFrame(() => {
				if (!frame.isConnected) return;
				frame.inert = false;
				if (document.activeElement === button) frame.focus({ preventScroll: true });
				button.inert = true;
				status.textContent = '';
			}));
		}

		const timeout = setTimeout(failed, 45000);
		frame.addEventListener('demo-error', failed, { once: true });
		frame.addEventListener(player.hasAttribute('wait-for-ready') ? 'demo-ready' : 'load', ready, { once: true });
		player.append(frame);
	};
}
