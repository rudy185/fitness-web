// 训练计划模板数据（共 3 套）
// 所有动作通过 exerciseId 引用 exercises-data.js 里的 38 个动作

const plans = [
    {
        id: "beginner_full_body",
        name: "新手全身训练",
        frequency: "每周 3 天",
        level: "初级",
        equipment: "哑铃 / 器械",
        description: "适合刚入门的新手，每次练遍全身主要肌群，动作好上手、恢复快。",
        days: [
            {
                name: "第 1 天：全身 A",
                exercises: [
                    { exerciseId: "Bodyweight_Squat", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Dumbbell_Bench_Press", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Wide-Grip_Lat_Pulldown", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Seated_Dumbbell_Press", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Plank", sets: 3, reps: "30-45 秒" }
                ]
            },
            {
                name: "第 2 天：全身 B",
                exercises: [
                    { exerciseId: "Leg_Press", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Pushups", sets: 3, reps: "8-12 次" },
                    { exerciseId: "One-Arm_Dumbbell_Row", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Butt_Lift_Bridge", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Dead_Bug", sets: 3, reps: "10-12 次" }
                ]
            },
            {
                name: "第 3 天：全身 C",
                exercises: [
                    { exerciseId: "Dumbbell_Lunges", sets: 3, reps: "10 次/每侧" },
                    { exerciseId: "Dumbbell_Flyes", sets: 3, reps: "12 次" },
                    { exerciseId: "Seated_Cable_Rows", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Side_Lateral_Raise", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Crunches", sets: 3, reps: "15 次" }
                ]
            }
        ]
    },
    {
        id: "home_bodyweight",
        name: "居家无器械自重",
        frequency: "每周 3 天",
        level: "初级",
        equipment: "纯自重",
        description: "不用去健身房、不用买器械，在家铺一块垫子就能练完。",
        days: [
            {
                name: "第 1 天：上肢与核心",
                exercises: [
                    { exerciseId: "Incline_Push-Up", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Pushups", sets: 3, reps: "8-12 次" },
                    { exerciseId: "Bench_Dips", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Plank", sets: 3, reps: "30-60 秒" },
                    { exerciseId: "Dead_Bug", sets: 3, reps: "12 次" }
                ]
            },
            {
                name: "第 2 天：下肢与臀腿",
                exercises: [
                    { exerciseId: "Bodyweight_Squat", sets: 4, reps: "15 次" },
                    { exerciseId: "Butt_Lift_Bridge", sets: 3, reps: "15 次" },
                    { exerciseId: "Single_Leg_Glute_Bridge", sets: 3, reps: "10 次/每侧" },
                    { exerciseId: "Glute_Kickback", sets: 3, reps: "12 次/每侧" },
                    { exerciseId: "Air_Bike", sets: 3, reps: "20 次" }
                ]
            },
            {
                name: "第 3 天：全身综合",
                exercises: [
                    { exerciseId: "Bodyweight_Squat", sets: 3, reps: "15 次" },
                    { exerciseId: "Pushups", sets: 3, reps: "10 次" },
                    { exerciseId: "Butt_Lift_Bridge", sets: 3, reps: "15 次" },
                    { exerciseId: "Flat_Bench_Lying_Leg_Raise", sets: 3, reps: "12 次" },
                    { exerciseId: "Plank", sets: 3, reps: "40 秒" }
                ]
            }
        ]
    },
    {
        id: "upper_lower_4day",
        name: "上下肢分化进阶",
        frequency: "每周 4 天",
        level: "中级",
        equipment: "杠铃 / 哑铃 / 器械",
        description: "把上肢和下肢分开练，单次训练量更足，适合有一定基础、想系统增肌的人。",
        days: [
            {
                name: "第 1 天：上肢 A（推为主）",
                exercises: [
                    { exerciseId: "Barbell_Bench_Press_-_Medium_Grip", sets: 4, reps: "8-10 次" },
                    { exerciseId: "Seated_Cable_Rows", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Seated_Dumbbell_Press", sets: 3, reps: "10 次" },
                    { exerciseId: "Side_Lateral_Raise", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Triceps_Pushdown", sets: 3, reps: "12 次" }
                ]
            },
            {
                name: "第 2 天：下肢 A（大腿前侧）",
                exercises: [
                    { exerciseId: "Barbell_Squat", sets: 4, reps: "8-10 次" },
                    { exerciseId: "Leg_Press", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Leg_Extensions", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Standing_Calf_Raises", sets: 3, reps: "15 次" },
                    { exerciseId: "Plank", sets: 3, reps: "45 秒" }
                ]
            },
            {
                name: "第 3 天：上肢 B（拉为主）",
                exercises: [
                    { exerciseId: "Pullups", sets: 4, reps: "6-10 次" },
                    { exerciseId: "Bent_Over_Barbell_Row", sets: 3, reps: "8-10 次" },
                    { exerciseId: "Dumbbell_Bench_Press", sets: 3, reps: "10-12 次" },
                    { exerciseId: "Reverse_Flyes", sets: 3, reps: "12-15 次" },
                    { exerciseId: "Dumbbell_Bicep_Curl", sets: 3, reps: "12 次" }
                ]
            },
            {
                name: "第 4 天：下肢 B（臀腿后侧）",
                exercises: [
                    { exerciseId: "Romanian_Deadlift", sets: 4, reps: "8-10 次" },
                    { exerciseId: "Barbell_Hip_Thrust", sets: 4, reps: "10-12 次" },
                    { exerciseId: "Lying_Leg_Curls", sets: 3, reps: "12 次" },
                    { exerciseId: "Dumbbell_Lunges", sets: 3, reps: "10 次/每侧" },
                    { exerciseId: "Flat_Bench_Lying_Leg_Raise", sets: 3, reps: "12-15 次" }
                ]
            }
        ]
    }
];