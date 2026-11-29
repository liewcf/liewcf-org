const form = document.querySelector('#contact-form');
const button = form.querySelector('button');
const statusLine = form.querySelector('#send-status');
const checkStatus = form.querySelector('#check-status');
const confirmation = document.querySelector('#contact-confirmation');
const email = form.elements.email;
const message = form.elements.message;
const unavailable = 'The form is unavailable. You can still use the email link above.';
let token = '';
let widgetId;
let sending = false;

function clearCheck(feedback) {
	token = '';
	button.disabled = true;
	checkStatus.textContent = feedback;
}

async function loadCheck() {
	checkStatus.textContent = 'Loading the spam check…';
	try {
		const config = await fetch(form.action, { signal: AbortSignal.timeout(10000) });
		if (!config.ok) throw new Error();
		const { siteKey } = await config.json();
		if (!siteKey) throw new Error();
		const script = document.createElement('script');
		script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
		await new Promise((resolve, reject) => {
			script.onload = resolve;
			script.onerror = reject;
			document.head.append(script);
		});
		checkStatus.textContent = 'Complete the spam check to send your message.';
		widgetId = window.turnstile.render('#contact-check', {
			sitekey: siteKey,
			action: 'contact',
			size: 'flexible',
			callback(value) {
				token = value;
				button.disabled = sending;
				checkStatus.textContent = 'Spam check complete.';
			},
			'expired-callback'() {
				clearCheck('The spam check expired. Please complete it again.');
			},
			'error-callback'() {
				clearCheck('The spam check could not finish. You can also use the email link above.');
			},
		});
	} catch {
		clearCheck(unavailable);
	}
}

form.addEventListener('submit', async (event) => {
	event.preventDefault();
	if (sending || !token) return;
	sending = true;
	button.disabled = true;
	email.readOnly = message.readOnly = true;
	statusLine.textContent = 'Sending…';
	try {
		const response = await fetch(form.action, {
			method: 'POST',
			signal: AbortSignal.timeout(30000),
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email: email.value.trim(), message: message.value, token }),
		});
		const result = await response.json();
		if (response.ok && result.accepted === true) {
			form.reset();
			form.hidden = true;
			confirmation.hidden = false;
			confirmation.querySelector('h2').focus();
		} else {
			statusLine.textContent = result.error || unavailable;
		}
	} catch {
		statusLine.textContent = 'Could not confirm sending. Your message is still here.';
	} finally {
		sending = false;
		email.readOnly = message.readOnly = false;
		clearCheck(form.hidden ? '' : 'Complete the new spam check to try again.');
		if (!form.hidden) {
			try {
				window.turnstile.reset(widgetId);
			} catch {
				clearCheck(unavailable);
			}
		}
	}
});

loadCheck();
