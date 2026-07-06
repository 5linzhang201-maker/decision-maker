const optionsInput = document.getElementById("optionsInput");
const decideButton = document.getElementById("decideButton");
const result = document.getElementById("result");

decideButton.addEventListener("click", function () {
    const options = optionsInput.value
        .split("\n")
        .map(function (option) {
            return option.trim();
        })
        .filter(function (option) {
            return option !== "";
        });

    if (options.length < 2) {
        result.textContent = "请至少输入两个选项";
        return;
    }

    const randomIndex = Math.floor(Math.random() * options.length);
    const selectedOption = options[randomIndex];

    result.textContent = selectedOption;
});