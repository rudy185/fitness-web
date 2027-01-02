const list = document.querySelector("#exercise-list");
const buttons = document.querySelectorAll(".filters button");
const equipmentSelect = document.querySelector("#equipment-filter");
const levelSelect = document.querySelector("#level-filter");
const resultCount = document.querySelector("#result-count");
const muscleGroups = document.querySelectorAll(".muscle-group");

let currentMuscle = "全部";

function showExercises() {
    list.innerHTML = "";

    const equipment = equipmentSelect.value;
    const level = levelSelect.value;

    for (const button of buttons) {
        if (button.dataset.muscle === currentMuscle) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    }

    for (const group of muscleGroups) {
        if (group.dataset.muscle === currentMuscle) {
            group.classList.add("active");
        } else {
            group.classList.remove("active");
        }
    }

let count = 0;

for (const exercise of exercises) {
    const matchMuscle = currentMuscle === "全部" || exercise.muscle === currentMuscle; 
    const matchEquipment = equipment === "全部" || exercise.equipment === equipment; 
    const matchLevel = level === "全部" || exercise.level === level;

    if (matchMuscle && matchEquipment && matchLevel) {
        count = count + 1;
        const item = document.createElement("li");
        item.className = "exercise-card";
        item.innerHTML = `
            <a class="exercise-card-link" href="exercise-detail.html?id=${exercise.id}">
                <h3>${exercise.name}</h3>
                <div class="exercise-tags">
                    <span class="tag">${exercise.muscle}</span>
                    <span class="tag">${exercise.equipment}</span>
                    <span class="tag">${exercise.level}</span>
                </div>
            </a>
        `;
        list.appendChild(item);
    }
}
    resultCount.textContent = "共找到 " + count + " 个动作";

    if (count === 0) {
        list.innerHTML = '<li class="empty-tip">没有符合条件的动作，试试放宽筛选条件。</li>';
    }
}


for (const button of buttons) {
    button.addEventListener("click",function() {
        currentMuscle = button.dataset.muscle;
        showExercises();
    })
}

for (const group of muscleGroups) {
    group.addEventListener("click", function () {
        const muscle = group.dataset.muscle;
        if (currentMuscle === muscle) {
            currentMuscle = "全部";
        } else {
            currentMuscle = muscle;
        }
        showExercises();
    });
}

equipmentSelect.addEventListener("change", showExercises);
levelSelect.addEventListener("change",showExercises);

showExercises();