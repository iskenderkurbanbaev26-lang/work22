const correctPassword = "12345";
const btn = document.getElementById('btn');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');

btn.onclick = function () {
  const userPassword = passwordInput.value;

  if (userPassword.length < 5) {
    message.textContent = "Пароль должен быть не менее 5 символов";
  } else if (userPassword === correctPassword) {
    message.textContent = "Пароль верный,Молодец";
  } else {
    message.textContent = "Неверный пароль. Еще раз";
    passwordInput.value = "";
  }
};
