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

function validateUsername() {
    if (username.value.trim().length < 2) {
        return showError(username, '#username-error', 'Please enter at least 2 characters');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    if(email.value.trim() === '' || !email.checkValidity()) {
        return showError(email, '#email-error', 'Please enter a valid email');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Please enter at least 8 characters');
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Password must match');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', "Accept terms to proceed");
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        result.textContent = `Вітаємо, ${username.value.trim()}!`;
    }
    else
    {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function(event) {
    result.textContent = '';
    validateUsername();
});
email.addEventListener('input', function(event) {
    result.textContent = '';
    validateEmail();
});
password.addEventListener('input', function(event) {
    result.textContent = '';
    validatePassword();
    if(confirmPassword.value !== '' && !confirmPassword.classList.contains('invalid')) {
        validateConfirmPassword();
    }

});
confirmPassword.addEventListener('input', function(event) {
    result.textContent = '';
    validateConfirmPassword();
});

terms.addEventListener('change', function(event) {
    result.textContent = '';
    validateTerms();
});

let togglePassword = document.querySelector('#toggle-password');
togglePassword.addEventListener('click', function(event) {
   if(password.type === "password")
       password.type = 'text';
   else
       password.type = 'password';
});

let strengthBar = document.querySelector('#strength-bar');
let strengthText = document.querySelector('#strength-text');

function updateStrength() {
    let value = password.value;
    let hasDigit = false;
    for (let char of value) {
        if('0123456789'.includes(char))
            hasDigit = true;
    }
    if(value.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Password security';
    }
    else if (value.length >= 12 && hasDigit) {
        strengthBar.style.width = '100%';
        strengthText.textContent = 'Password is secure';
        strengthBar.style.backgroundColor = '#8afb71';
    }
    else if (value.length >= 8 && hasDigit) {
        strengthBar.style.width = '66%';
        strengthText.textContent = 'Password is acceptable';
        strengthBar.style.backgroundColor = '#fbf071';
    }
    else {
        strengthBar.style.width = '33%';
        strengthText.textContent = 'Password is weak';
        strengthBar.style.backgroundColor = '#fb7185';
    }

}
password.addEventListener('input', updateStrength);

