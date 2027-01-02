function createMuscleMapHtml() {
    return `
        <div class="detail-visual">
            <div class="detail-muscle-maps">
                <div class="detail-muscle-figure">
                    <svg viewBox="0 0 200 400" aria-label="目标肌群正面图">
                        <g class="body-base">
                            <circle cx="100" cy="34" r="19"/>
                            <path d="M91 51 L109 51 L112 67 L142 73 C149 75 153 82 155 92 L173 198 L178 214 C179 221 174 227 169 226 C165 225 162 219 160 212 L157 199 L139 112 L135 128 L129 174 L134 205 L131 286 L127 368 L136 382 C137 385 134 388 128 388 L114 388 C111 388 109 385 110 381 L112 368 L108 286 L102 218 L98 218 L92 286 L88 368 L90 381 C91 385 89 388 86 388 L72 388 C66 388 63 385 64 382 L73 368 L69 286 L66 205 L71 174 L65 128 L61 112 L43 199 L40 212 C38 219 35 225 31 226 C26 227 21 221 22 214 L27 198 L45 92 C47 82 51 75 58 73 L88 67 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="肩部">
                            <title>肩部</title>
                            <path d="M68 74 C56 75 49 82 47 96 C47 104 52 108 59 107 C64 103 68 92 70 80 Z"/>
                            <path d="M132 74 C144 75 151 82 153 96 C153 104 148 108 141 107 C136 103 132 92 130 80 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="胸部">
                            <title>胸部</title>
                            <path d="M71 80 C79 78 92 80 98 85 L98 113 C90 118 75 117 68 109 C66 101 67 88 71 80 Z"/>
                            <path d="M129 80 C121 78 108 80 102 85 L102 113 C110 118 125 117 132 109 C134 101 133 88 129 80 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="手臂">
                            <title>手臂</title>
                            <path d="M47 106 L58 109 L52 148 L40 145 Z"/>
                            <path d="M39 150 L51 153 L43 196 L30 194 Z"/>
                            <path d="M153 106 L142 109 L148 148 L160 145 Z"/>
                            <path d="M161 150 L149 153 L157 196 L170 194 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="腹部">
                            <title>腹部</title>
                            <rect x="82" y="120" width="16" height="19" rx="4"/>
                            <rect x="102" y="120" width="16" height="19" rx="4"/>
                            <rect x="83" y="142" width="15" height="19" rx="4"/>
                            <rect x="102" y="142" width="15" height="19" rx="4"/>
                            <path d="M84 164 L98 164 L98 186 L89 182 Z"/>
                            <path d="M116 164 L102 164 L102 186 L111 182 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="腿部">
                            <title>腿部</title>
                            <path d="M70 206 C80 204 92 210 96 222 L92 282 C84 286 76 285 71 280 L68 220 Z"/>
                            <path d="M130 206 C120 204 108 210 104 222 L108 282 C116 286 124 285 129 280 L132 220 Z"/>
                            <path d="M72 294 C80 291 88 292 91 296 L87 360 C82 363 77 362 74 358 L70 318 Z"/>
                            <path d="M128 294 C120 291 112 292 109 296 L113 360 C118 363 123 362 126 358 L130 318 Z"/>
                        </g>
                    </svg>
                    <p>正面</p>
                </div>

                <div class="detail-muscle-figure">
                    <svg viewBox="0 0 200 400" aria-label="目标肌群背面图">
                        <g class="body-base">
                            <circle cx="100" cy="34" r="19"/>
                            <path d="M91 51 L109 51 L112 67 L142 73 C149 75 153 82 155 92 L173 198 L178 214 C179 221 174 227 169 226 C165 225 162 219 160 212 L157 199 L139 112 L135 128 L129 174 L134 205 L131 286 L127 368 L136 382 C137 385 134 388 128 388 L114 388 C111 388 109 385 110 381 L112 368 L108 286 L102 218 L98 218 L92 286 L88 368 L90 381 C91 385 89 388 86 388 L72 388 C66 388 63 385 64 382 L73 368 L69 286 L66 205 L71 174 L65 128 L61 112 L43 199 L40 212 C38 219 35 225 31 226 C26 227 21 221 22 214 L27 198 L45 92 C47 82 51 75 58 73 L88 67 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="肩部">
                            <title>肩部</title>
                            <path d="M68 74 C56 75 49 82 47 96 C47 104 52 108 59 107 C64 103 68 92 70 80 Z"/>
                            <path d="M132 74 C144 75 151 82 153 96 C153 104 148 108 141 107 C136 103 132 92 130 80 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="背部">
                            <title>背部</title>
                            <path d="M88 68 L112 68 L127 80 L100 108 L73 80 Z"/>
                            <path d="M70 85 L97 112 L97 168 L76 166 L68 124 Z"/>
                            <path d="M130 85 L103 112 L103 168 L124 166 L132 124 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="手臂">
                            <title>手臂</title>
                            <path d="M47 106 L58 109 L52 148 L40 145 Z"/>
                            <path d="M39 150 L51 153 L43 196 L30 194 Z"/>
                            <path d="M153 106 L142 109 L148 148 L160 145 Z"/>
                            <path d="M161 150 L149 153 L157 196 L170 194 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="臀部">
                            <title>臀部</title>
                            <path d="M71 174 L98 174 L98 214 C86 220 71 215 67 202 C66 191 68 182 71 174 Z"/>
                            <path d="M129 174 L102 174 L102 214 C114 220 129 215 133 202 C134 191 132 182 129 174 Z"/>
                        </g>
                        <g class="detail-muscle-group" data-muscle="腿部">
                            <title>腿部</title>
                            <path d="M68 218 C77 223 89 223 96 218 L92 282 C84 286 76 285 71 280 Z"/>
                            <path d="M132 218 C123 223 111 223 104 218 L108 282 C116 286 124 285 129 280 Z"/>
                            <path d="M72 294 C80 290 88 291 91 296 C92 314 90 326 87 360 C82 363 77 362 74 358 C70 330 69 312 72 294 Z"/>
                            <path d="M128 294 C120 290 112 291 109 296 C108 314 110 326 113 360 C118 363 123 362 126 358 C130 330 131 312 128 294 Z"/>
                        </g>
                    </svg>
                    <p>背面</p>
                </div>
            </div>

            <div class="muscle-legend">
                <span class="legend-item"><span class="legend-dot primary"></span>主练部位</span>
                <span class="legend-item"><span class="legend-dot secondary"></span>辅助部位</span>
            </div>
        </div>
    `;
}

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

    // 预留的动图 / 视频插座：以后在 exercises-data.js 里给动作加上 video 或 gif 字段就会自动播放
    let mediaHtml = "";
    if (exercise.video) {
        mediaHtml = `
            <div class="detail-media">
                <video class="detail-video" src="${exercise.video}" autoplay loop muted playsinline controls></video>
            </div>
        `;
    } else if (exercise.gif) {
        mediaHtml = `
            <div class="detail-media">
                <img class="detail-gif" src="${exercise.gif}" alt="${exercise.name}动作演示">
            </div>
        `;
    }

    const relatedExercises = exercises.filter(function (item) {
        return item.muscle === exercise.muscle && item.id !== exercise.id;
    }).slice(0, 4);

    let relatedHtml = "";
    for (const item of relatedExercises) {
        relatedHtml += `
            <li class="exercise-card">
                <a class="exercise-card-link" href="exercise-detail.html?id=${item.id}">
                    <h3>${item.name}</h3>
                    <div class="exercise-tags">
                        <span class="tag">${item.muscle}</span>
                        <span class="tag">${item.equipment}</span>
                        <span class="tag">${item.level}</span>
                    </div>
                </a>
            </li>
        `;
    }

    detail.innerHTML = `
        <article class="detail-card">
            <h1>${exercise.name}</h1>
            <p class="english-name">${exercise.englishName}</p>

            <div class="exercise-tags">
                <span class="tag tag-primary">主练：${exercise.muscle}</span>
                <span class="tag tag-secondary">辅助：${secondaryText}</span>
                <span class="tag">器械：${exercise.equipment}</span>
                <span class="tag">难度：${exercise.level}</span>
            </div>

            ${mediaHtml}
            ${createMuscleMapHtml()}

            <section class="detail-section">
                <h2>动作步骤</h2>
                <ol>${stepsHtml}</ol>
            </section>

            <section class="detail-section mistakes-box">
                <h2>常见错误</h2>
                <ul>${mistakesHtml}</ul>
            </section>
        </article>

        <section class="related-section">
            <h2>同部位其他动作</h2>
            <ul class="related-list">${relatedHtml}</ul>
        </section>
    `;

    const detailGroups = document.querySelectorAll(".detail-muscle-group");
    for (const group of detailGroups) {
        const muscleName = group.dataset.muscle;
        if (muscleName === exercise.muscle) {
            group.classList.add("primary");
        } else if (exercise.secondaryMuscles.includes(muscleName)) {
            group.classList.add("secondary");
        }
    }
}