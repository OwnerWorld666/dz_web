let canvas = document.querySelector("#notebook");
if (canvas) {
  let context = canvas.getContext("2d");
  context.fillStyle = "#e9f1e5";
  context.fillRect(0, 0, 300, 130);
  context.strokeStyle = "#27634b";
  context.lineWidth = 3;
  context.strokeRect(65, 25, 85, 80);
  context.strokeRect(150, 25, 85, 80);
  for (let y = 45; y < 100; y += 15) {
    context.beginPath();
    context.moveTo(80, y);
    context.lineTo(135, y);
    context.moveTo(165, y);
    context.lineTo(220, y);
    context.stroke();
  }
}

let form = document.querySelector("#feedback");
if (form) {
  document.querySelector("#check-message").disabled = false;
  let interest = document.querySelector("#interest");
  let rating = document.querySelector("#rating");
  let result = document.querySelector("#result");
  interest.addEventListener("input", function () {
    rating.value = interest.value;
  });
  form.addEventListener("submit", function (event) {
    // отменяем отправку, поскольку у статического сайта нет обработчика на сервере
    event.preventDefault();
    result.textContent = "Поля заполнены правильно. Это учебная демонстрация — сообщение не отправлено, данные не сохранены.";
  });
  form.addEventListener("reset", function () {
    rating.value = "5";
    result.textContent = "";
  });
  let dialog = document.querySelector("#project-note");
  document.querySelector("#open-note").addEventListener("click", function () {
    dialog.showModal();
  });
}
