const params = new URLSearchParams(window.location.search);
const exerciseId = params.get("id");

const exercise = exercises.find(function (item) {
    return item.id === exerciseId;
});

const detail = document.querySelector("#exercise-detail");

if (!exercise) {
    detail.innerHTML = "<p>没有找到这个动作，请返回动作列表重新选择。</p>";
} else {
    document.title = exercise.name + " - 我的健身网页";

    let secondaryText = "无";
    if (exercise.secondaryMuscles.length > 0) {
        secondaryText = exercise.secondaryMuscles.join("、");
    }

    let stepsHtml = "";
    for (const step of exercise.steps) {
        stepsHtml += `<li>${step}</li>`;
    }

    let mistakesHtml = "";
    for (const mistake of exercise.mistakes) {
        mistakesHtml += `<li>${mistake}</li>`;
    }

    detail.innerHTML = `
        <article class="detail-card">
            <h1>${exercise.name}</h1>
            <p class="english-name">${exercise.englishName}</p>

            <div class="exercise-tags">
                <span class="tag">主练：${exercise.muscle}</span>
                <span class="tag">辅助：${secondaryText}</span>
                <span class="tag">器械：${exercise.equipment}</span>
                <span class="tag">难度：${exercise.level}</span>
            </div>

            <div class="image-placeholder">
                动作示意图位置（后续补充）
            </div>

            <section class="detail-section">
                <h2>动作步骤</h2>
                <ol>${stepsHtml}</ol>
            </section>

            <section class="detail-section">
                <h2>常见错误</h2>
                <ul>${mistakesHtml}</ul>
            </section>
        </article>
    `;
}