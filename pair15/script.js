let form = document.querySelector('#register-form');
let username = form.querySelector('#username');
let password = form.querySelector('#password');
let email = form.querySelector('#email');
let confirmPassword = form.querySelector('#confirm-password');
let terms = form.querySelector('#terms');
let result = form.querySelector('#result');

function showError(input, errorId, message){
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}
function showSuccess(input, errorId){
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}