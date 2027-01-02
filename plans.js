const planList = document.querySelector("#plan-list");
const planDetail = document.querySelector("#plan-detail");

let currentPlanId = plans[0].id;
let currentDayIndex = 0;

function findExercise(exerciseId) {
    return exercises.find(function (item) {
        return item.id === exerciseId;
    });
}

function showPlans() {
    planList.innerHTML = "";

    for (const plan of plans) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "plan-card";
        if (plan.id === currentPlanId) {
            card.classList.add("active");
        }

        card.innerHTML = `
            <h3>${plan.name}</h3>
            <p class="plan-desc">${plan.description}</p>
            <div class="exercise-tags">
                <span class="tag">${plan.frequency}</span>
                <span class="tag">${plan.level}</span>
                <span class="tag">${plan.equipment}</span>
            </div>
        `;

        card.addEventListener("click", function () {
            currentPlanId = plan.id;
            currentDayIndex = 0;
            showPlans();
            showPlanDetail();
        });

        planList.appendChild(card);
    }
}

function showPlanDetail() {
    const plan = plans.find(function (item) {
        return item.id === currentPlanId;
    });
    const currentDay = plan.days[currentDayIndex];

    let dayButtonsHtml = "";
    for (let i = 0; i < plan.days.length; i++) {
        const day = plan.days[i];
        let activeClass = "";
        if (i === currentDayIndex) {
            activeClass = " active";
        }
        dayButtonsHtml += `<button type="button" class="day-tab${activeClass}" data-index="${i}">${day.name}</button>`;
    }

    let itemsHtml = "";
    for (const item of currentDay.exercises) {
        const ex = findExercise(item.exerciseId);
        if (!ex) {
            continue;
        }

        itemsHtml += `
            <li class="workout-item">
                <div class="workout-item-main">
                    <a class="workout-exercise-link" href="exercise-detail.html?id=${ex.id}">${ex.name}</a>
                    <div class="exercise-tags">
                        <span class="tag">${ex.muscle}</span>
                        <span class="tag">${ex.equipment}</span>
                    </div>
                </div>
                <div class="workout-target">${item.sets} 组 × ${item.reps}</div>
            </li>
        `;
    }

    planDetail.innerHTML = `
        <section class="workout-panel">
            <h2>${plan.name}</h2>
            <p class="plan-tip">点击任意动作名称，可直接查看动作步骤与目标肌群。</p>
            <div class="day-tabs">${dayButtonsHtml}</div>
            <ul class="workout-list">${itemsHtml}</ul>
        </section>
    `;

    const dayTabs = document.querySelectorAll(".day-tab");
    for (const tab of dayTabs) {
        tab.addEventListener("click", function () {
            currentDayIndex = Number(tab.dataset.index);
            showPlanDetail();
        });
    }
}

showPlans();
showPlanDetail();