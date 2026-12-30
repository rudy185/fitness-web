const list = document.querySelector("#exercise-list");
const buttons = document.querySelectorAll(".filters button");

function showExercises(muscle){
    list.innerHTML = "";

    for (const exercise of exercises) {
        if (muscle === "全部" || exercise.muscle === muscle) {
            const item = document.createElement("li");
            item.textContent = exercise.name + "(" + exercise.muscle + ", " + exercise.equipment + ", " + exercise.level + ")";
            list.appendChild(item);
        }
    }
}

    for (const button of buttons) {
        button.addEventListener("click", function(){
            showExercises(button.dataset.muscle);
        });
    }

    showExercises("全部");