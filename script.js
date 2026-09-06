const messagebutton = document.querySelector('.motivation-button');
const motivationMessage = document.querySelector('.motivation-message');

const messages = [
    "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",];
   
    messagebutton.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * messages.length);
        motivationMessage.textContent = messages[randomIndex];
    });