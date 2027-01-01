const list = document.querySelector("#exercise-list");
const buttons = document.querySelectorAll(".filters button");

function showExercises(muscle) {
    list.innerHTML = "";

    for (const button of buttons) {
        if ( button.dataset.muscle === muscle) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    }

    for (const exercise of exercises) {
        if (muscle === "全部" || exercise.muscle === muscle) {
            const item = document.createElement("li");
            item.className = "exercise-card";
            item.innerHTML = `
                <h3>${exercise.name}</h3>
                <div class="exercise-tags">
                    <span class="tag">${exercise.muscle}</span>
                    <span class="tag">${exercise.equipment}</span>
                    <span class="tag">${exercise.level}</span>
                </div>
            `;
            list.appendChild(item);
        }
    }
}

for (const button of buttons) {
    button.addEventListener("click", function() {
        showExercises(button.dataset.muscle);
    });
}

showExercises("全部");