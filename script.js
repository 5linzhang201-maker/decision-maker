const optionsInput = document.getElementById("optionsInput");
const decideButton = document.getElementById("decideButton");
const clearButton = document.getElementById("clearButton");

const optionCount = document.getElementById("optionCount");
const result = document.getElementById("result");
const resultHint = document.getElementById("resultHint");

const templateButtons = document.querySelectorAll(
    ".template-button"
);

const defaultOptions = [
    "看电影",
    "出去散步",
    "打游戏",
    "看书",
    "做饭"
];

/*
 * 各个常用模板中的候选选项。
 */
const templates = {
    food: [
        "火锅",
        "烧烤",
        "炒饭",
        "米粉",
        "面条",
        "汉堡",
        "麻辣烫",
        "自己做饭"
    ],

    weekend: [
        "去公园散步",
        "看一场电影",
        "逛商场",
        "去书店",
        "在家做饭",
        "整理房间",
        "找朋友聊天",
        "在家休息"
    ],

    evening: [
        "看电影",
        "阅读半小时",
        "出去散步",
        "整理房间",
        "学习一项新技能",
        "听音乐",
        "早点睡觉",
        "做一顿夜宵"
    ],

    exercise: [
        "散步30分钟",
        "慢跑20分钟",
        "跳绳15分钟",
        "做拉伸运动",
        "骑自行车",
        "做一组深蹲",
        "跟练健身视频",
        "今天休息恢复"
    ]
};

/*
 * 模板的中文名称。
 */
const templateNames = {
    food: "今天吃什么",
    weekend: "周末做什么",
    evening: "今晚做什么",
    exercise: "随机运动"
};

let isDeciding = false;

/*
 * 获取输入框中的有效选项。
 * 自动删除空行、首尾空格和重复项。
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

/*
 * 更新有效选项数量。
 */
function updateOptionCount() {
    const options = getOptions();

    optionCount.textContent =
        `${options.length} 个有效选项`;
}

/*
 * 将输入内容保存在当前浏览器中。
 */
function saveOptions() {
    localStorage.setItem(
        "decisionMakerOptions",
        optionsInput.value
    );
}

/*
 * 清除结果文字上的动画和警告样式。
 */
function resetResultClasses() {
    result.classList.remove(
        "warning",
        "result-pop",
        "final-result"
    );
}

/*
 * 从候选选项中随机抽取一项。
 */
function getRandomOption(options) {
    const randomIndex = Math.floor(
        Math.random() * options.length
    );

    return options[randomIndex];
}

/*
 * 暂时禁用或恢复模板按钮。
 */
function setTemplateButtonsDisabled(disabled) {
    templateButtons.forEach(function (button) {
        button.disabled = disabled;
    });
}

/*
 * 加载用户点击的常用模板。
 */
function applyTemplate(templateKey, clickedButton) {
    if (isDeciding) {
        return;
    }

    const selectedTemplate = templates[templateKey];

    if (!selectedTemplate) {
        return;
    }

    optionsInput.value = selectedTemplate.join("\n");

    saveOptions();
    updateOptionCount();
    resetResultClasses();

    result.textContent = "模板已载入";

    resultHint.textContent =
        `已载入“${templateNames[templateKey]}”，可以继续修改选项。`;

    decideButton.textContent = "帮我决定";

    templateButtons.forEach(function (button) {
        button.classList.remove("selected");
    });

    clickedButton.classList.add("selected");

    window.setTimeout(function () {
        clickedButton.classList.remove("selected");
    }, 700);

    optionsInput.focus();
}

/*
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

    setTemplateButtonsDisabled(true);

    decideButton.textContent = "正在思考中……";

    resultHint.textContent =
        "正在认真比较每一个选项。";

    let changeCount = 0;
    const totalChanges = 22;

    const animation = window.setInterval(function () {
        result.textContent =
            getRandomOption(options);

        result.classList.remove(
            "result-pop",
            "final-result"
        );

        /*
         * 强制浏览器重新计算样式，
         * 让动画每次都可以重新播放。
         */
        void result.offsetWidth;

        result.classList.add("result-pop");

        changeCount++;

        if (changeCount >= totalChanges) {
            window.clearInterval(animation);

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

            setTemplateButtonsDisabled(false);

            decideButton.textContent =
                "再决定一次";

            isDeciding = false;
        }
    }, 85);
}

/*
 * 清空全部选项。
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

    decideButton.textContent = "帮我决定";

    updateOptionCount();

    optionsInput.focus();
}

/*
 * 页面打开时，读取上次保存的选项。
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

/*
 * 点击“帮我决定”按钮。
 */
decideButton.addEventListener(
    "click",
    makeDecision
);

/*
 * 点击“清空”按钮。
 */
clearButton.addEventListener(
    "click",
    clearOptions
);

/*
 * 输入内容发生变化时，更新数量并自动保存。
 */
optionsInput.addEventListener(
    "input",
    function () {
        updateOptionCount();
        saveOptions();
    }
);

/*
 * 使用 Ctrl + Enter 快速开始。
 * Mac电脑可以使用 Command + Enter。
 */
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

/*
 * 给每一个模板按钮添加点击事件。
 */
templateButtons.forEach(function (button) {
    button.addEventListener(
        "click",
        function () {
            const templateKey =
                button.dataset.template;

            applyTemplate(
                templateKey,
                button
            );
        }
    );
});

/*
 * 页面加载时执行。
 */
loadOptions();