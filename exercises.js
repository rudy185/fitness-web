const exercises = [
    { name:"俯卧撑",muscle:"胸部"},
    { name:"卧推",muscle:"胸部"},
    { name:"引体向上",muscle:"背部"},
    { name:"杠铃划船",muscle:"背部"},
    { name:"深蹲",muscle:"腿部"},
    { name:"箭步蹲",muscle:"腿部"},
    { name: "哑铃推举", muscle: "肩部" },
    { name: "侧平举", muscle: "肩部" },
    { name: "卷腹", muscle: "腹部" },
    { name: "平板支撑", muscle: "腹部" },
];

const list = document.querySelector("#exercise-list");
const buttons = document.querySelectorAll(".filters button");

function showExercises(muscle) {
   list.innerHTML = "";
   
   for (const exercise of exercises) {
       if (muscle === "全部" || exercise.muscle === muscle) {
         const item = document.createElement("li");
         item.textContent = exercise.name + "(" + exercise.muscle + ")";
         list.appendChild(item);
       }
   }
}

for (const button of buttons) {
    button.addEventListener("click",function () {
        showExercises(button.dataset.muscle);
    });
}

showExercises("全部");
