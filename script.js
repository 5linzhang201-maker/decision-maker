const optionsInput = document.getElementById("optionsInput");
const decideButton = document.getElementById("decideButton");
const clearButton = document.getElementById("clearButton");

const optionCount = document.getElementById("optionCount");
const result = document.getElementById("result");
const resultHint = document.getElementById("resultHint");

const defaultOptions = [
    "看电影",
    "出去散步",
    "打游戏",
    "看书",
    "做饭"
];

let isDeciding = false;

/**
 * 获取输入框中的有效选项。
 * 自动去掉空行、首尾空格和重复项。
 */
function getOptions() {
    const options = optionsInput.value
        .split("\n")
        .map(function (option) {
            return option.trim();
        })
        .filter(function (option) {
            return option !== "";
        });

    return [...new Set(options)];
}

/**
 * 更新选项数量。
 */
function updateOptionCount() {
    const options = getOptions();

    optionCount.textContent =
        `${options.length} 个有效选项`;
}

/**
 * 保存输入内容到浏览器。
 */
function saveOptions() {
    localStorage.setItem(
        "decisionMakerOptions",
        optionsInput.value
    );
}

/**
 * 清除结果区域的动画样式。
 */
function resetResultClasses() {
    result.classList.remove(
        "warning",
        "result-pop",
        "final-result"
    );
}

/**
 * 随机选择一个选项。
 */
function getRandomOption(options) {
    const randomIndex = Math.floor(
        Math.random() * options.length
    );

    return options[randomIndex];
}

/**
 * 开始随机决定。
 */
function makeDecision() {
    if (isDeciding) {
        return;
    }

    const options = getOptions();

    resetResultClasses();

    if (options.length < 2) {
        result.textContent = "选项还不够";
        resultHint.textContent =
            "请至少输入两个不同的选项。";

        result.classList.add("warning");

        return;
    }

    isDeciding = true;

    decideButton.disabled = true;
    clearButton.disabled = true;

    decideButton.textContent = "正在思考中……";

    resultHint.textContent =
        "正在认真比较每一个选项。";

    let changeCount = 0;
    const totalChanges = 22;

    const animation = setInterval(function () {
        result.textContent =
            getRandomOption(options);

        result.classList.remove(
            "result-pop",
            "final-result"
        );

        void result.offsetWidth;

        result.classList.add("result-pop");

        changeCount++;

        if (changeCount >= totalChanges) {
            clearInterval(animation);

            const finalDecision =
                getRandomOption(options);

            result.textContent =
                `🎉 ${finalDecision}`;

            resultHint.textContent =
                "决定好了，就勇敢执行吧。";

            result.classList.remove("result-pop");

            void result.offsetWidth;

            result.classList.add("final-result");

            decideButton.disabled = false;
            clearButton.disabled = false;

            decideButton.textContent =
                "再决定一次";

            isDeciding = false;
        }
    }, 85);
}

/**
 * 清空输入框。
 */
function clearOptions() {
    if (isDeciding) {
        return;
    }

    optionsInput.value = "";

    localStorage.removeItem(
        "decisionMakerOptions"
    );

    resetResultClasses();

    result.textContent = "等待选择";
    resultHint.textContent =
        "先输入两个或更多选项。";

    updateOptionCount();

    optionsInput.focus();
}

/**
 * 页面打开时读取上次保存的选项。
 */
function loadOptions() {
    const savedOptions = localStorage.getItem(
        "decisionMakerOptions"
    );

    if (savedOptions !== null) {
        optionsInput.value = savedOptions;
    } else {
        optionsInput.value =
            defaultOptions.join("\n");
    }

    updateOptionCount();
}

decideButton.addEventListener(
    "click",
    makeDecision
);

clearButton.addEventListener(
    "click",
    clearOptions
);

optionsInput.addEventListener(
    "input",
    function () {
        updateOptionCount();
        saveOptions();
    }
);

optionsInput.addEventListener(
    "keydown",
    function (event) {
        const isShortcut =
            (event.ctrlKey || event.metaKey) &&
            event.key === "Enter";

        if (isShortcut) {
            event.preventDefault();
            makeDecision();
        }
    }
);

loadOptions();