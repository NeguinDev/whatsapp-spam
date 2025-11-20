function start(message, count, interval) {
	for (let i = 0; i < count; i++) {
		setTimeout(() => {
			sendMessage(message);
		}, i * interval);
	}
}

async function sendMessage(message) {
	const main = document.querySelector("#main");

	main.querySelector(`div[contenteditable="true"]`).focus();    
	await document.execCommand('insertText', false, message);
    
	setTimeout(() => {
		const iconSend = main.querySelector('[data-testid="send"]') || main.querySelector('[data-icon="wds-ic-send-filled"]');
		iconSend.click();
	}, 100);
}

const message = prompt('Enter your message')
const count = prompt('Enter your count')
const interval = prompt('Enter your intervals')

start(message, count, interval);
