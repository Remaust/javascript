let form = document.querySelector('#tournament-form');
let username = form.querySelector('#username');
let email = form.querySelector('#email');
let rating = form.querySelector('#rating');
let code = form.querySelector('#code');
let terms = form.querySelector('#terms');
let result = form.querySelector('#result');

function showError(input, errorId, message)
{
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId)
{
    input.classList.remove('invalid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateUsername()
{
    if (username.value.trim().length < 3)
    {
        return showError(username, '#username-error', "Ім'я має містити хоча б 3 символи");
    }
    return showSuccess(username, '#username-error');
}

function validateEmail()
{
    if (email.value.trim() === '' || !email.checkValidity())
    {
        return showError(email, '#email-error', 'Введіть правильну електронну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validateRating()
{
    let value = rating.value.trim();
    let number = Number(value);

    if (value.length < 3 || Number.isNaN(number) || number < 100 || number > 3000)
    {
        return showError(rating, '#rating-error', 'Рейтинг має бути числом від 100 до 3000');
    }
    return showSuccess(rating, '#rating-error');
}

function validateCode()
{
    let value = code.value.trim();
    let digits = '0123456789';
    let day = Number(value.slice(2));

    if (value.length !== 4 || value.slice(0, 2) !== 'CT' || !digits.includes(value[2]) || !digits.includes(value[3]) || day < 1 || day > 31)
    {
        return showError(code, '#code-error', 'Неправильний код');
    }
    return showSuccess(code, '#code-error');
}

function validateTerms()
{
    if (!terms.checked)
    {
        return showError(terms, '#terms-error', 'Погодьтеся з правилами турніру');
    }
    return showSuccess(terms, '#terms-error');
}

function getSection()
{
    let number = Number(rating.value);

    if (number < 1200)
    {
        return 'Початківці';
    }
    else if (number < 1800)
    {
        return 'Середні';
    }
    else if (number < 2200)
    {
        return 'Досвідчені';
    }
    else
    {
        return 'Експерти';
    }
}

form.addEventListener('submit', function (event)
{
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let ratingOK = validateRating();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && ratingOK && codeOK && termsOK)
    {
        result.textContent = `${username.value.trim()}, вас зареєстровано на турнір! Ваш рейтинг: ${rating.value.trim()}. Ваша секція: ${getSection()}.`;
    }
});
