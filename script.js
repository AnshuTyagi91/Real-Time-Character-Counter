const textBox = document.getElementById('textBox');
const totalCharsSpan = document.getElementById('totalChars');
const remainingCharsSpan = document.getElementById('remainingChars');
const maxLength = parseInt(textBox.getAttribute('maxlength'));

textBox.addEventListener('input', () => {
    const currentLength = textBox.value.length;
    totalCharsSpan.textContent = currentLength;
    remainingCharsSpan.textContent = maxLength - currentLength;
});

// Initialize the counter on page load
document.addEventListener('DOMContentLoaded', () => {
    const currentLength = textBox.value.length;
    totalCharsSpan.textContent = currentLength;
    remainingCharsSpan.textContent = maxLength - currentLength;
});