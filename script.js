const form = document.querySelector(".custom-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const selectedRadio = form.querySelector('input[name="variant"]:checked');
  const selectedCheckboxes = form.querySelectorAll(
    'input[name="additional"]:checked',
  );

  console.log("Обраний варіант:", selectedRadio ? selectedRadio.value : null);
  console.log(
    "Додаткові варіанти:",
    Array.from(selectedCheckboxes, (item) => item.value),
  );

  alert("Форму успішно відправлено!");
});
