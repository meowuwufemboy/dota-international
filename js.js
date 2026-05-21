const form = document.getElementById('teamForm');
const repoLink = document.getElementById('repoLink');
const captainRole = document.getElementById('captainRole');
const secretKey = document.getElementById('secretKey');
const techStack = document.getElementById('techStack');
const submitBtn = document.getElementById('submitBtn');

const repoHint = document.getElementById('repoHint');
const keyHint = document.getElementById('keyHint');
const techHint = document.getElementById('techHint');

const repoRegex = /^(?:https:\/\/)?github\.com\/[a-zA-Z0-9_-]{2,20}\/[a-zA-Z0-9_-]{3,30}$/;
const techRegex = /^[a-zA-Z0-9а-яА-ЯёЁ\s,+#.-]{2,}$/;

function validateRepo() {
    if (repoRegex.test(repoLink.value)) {
        repoHint.textContent = 'Ссылка корректна';
        repoHint.className = 'hint success-text';
        return true;
    } else {
        repoHint.textContent = 'Неверный формат ссылки GitHub';
        repoHint.className = 'hint error-text';
        return false;
    }
}

function validateKey() {
    const role = captainRole.value;
    const value = secretKey.value;
    let currentRegex;
    let errorMsg;

    if (role === 'developer') {
        currentRegex = /^[0-9a-fA-F]{8}$/;
        errorMsg = 'Ключ разработчика должен состоять из 8 HEX-символов';
    } else {
        currentRegex = /^#[a-zA-Z0-9]{5,}$/;
        errorMsg = 'Ключ дизайнера должен начинаться с # и быть от 6 символов';
    }

    if (currentRegex.test(value)) {
        keyHint.textContent = 'Ключ корректен';
        keyHint.className = 'hint success-text';
        return true;
    } else {
        keyHint.textContent = errorMsg;
        keyHint.className = 'hint error-text';
        return false;
    }
}

function validateTech() {
    if (techRegex.test(techStack.value.trim())) {
        techHint.textContent = 'Стек заполнен правильно';
        techHint.className = 'hint success-text';
        return true;
    } else {
        techHint.textContent = 'Поле не должно быть пустым';
        techHint.className = 'hint error-text';
        return false;
    }
}

function checkFormValidity() {
    const isRepoValid = validateRepo();
    const isKeyValid = validateKey();
    const isTechValid = validateTech();

    if (isRepoValid && isKeyValid && isTechValid) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

repoLink.addEventListener('input', checkFormValidity);
captainRole.addEventListener('change', checkFormValidity);
secretKey.addEventListener('input', checkFormValidity);
techStack.addEventListener('input', checkFormValidity);

form.addEventListener('submit', (e) => {
    e.preventDefault();
});