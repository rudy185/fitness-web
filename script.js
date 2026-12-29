console.log("script.js 已经加载");

const tips = [
    "训练前先热身5到10分钟。",
    "动作标准比重量更重要。",
    "训练后记得补充水分。",
    "保证睡眠，肌肉是再休息时生长的。",
];

const tipbutton = document.querySelector("#tip-button");
const tipText = document.querySelector("#tip-text");

tipbutton.addEventListener("click", function(){
    const index = Math.floor(Math.random() * tips.length);
    tipText.textContent = tips[index];
})