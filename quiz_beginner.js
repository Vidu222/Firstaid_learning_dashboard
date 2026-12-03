const beginnerQuiz = [

    {
        question: "What is the emergency phone number in New Zealand?",
        options: [
            "911",
            "111",
            "999",
            "000"
        ],
        answer: 1
    },

    {
        question: "What should you do first when approaching an injured person?",
        options: [
            "Give them water",
            "Check that the area is safe",
            "Move them immediately",
            "Ask them to stand up"
        ],
        answer: 1
    },

    {
        question: "What should you do for a minor burn?",
        options: [
            "Apply butter",
            "Apply ice directly",
            "Cool it under cool running water",
            "Put toothpaste on it"
        ],
        answer: 2
    },

    {
        question: "What should you do when someone has a small cut that is bleeding?",
        options: [
            "Apply direct pressure with a clean dressing",
            "Apply ice directly to the wound",
            "Leave it bleeding",
            "Put toothpaste on it"
        ],
        answer: 0
    },

    {
        question: "What position should an unconscious person who is breathing normally usually be placed in?",
        options: [
            "Standing position",
            "Recovery position",
            "Sitting position",
            "Face-down position"
        ],
        answer: 1
    },

    {
        question: "What should you use to protect yourself when dealing with another person's blood?",
        options: [
            "Gloves",
            "A towel",
            "Water",
            "A blanket"
        ],
        answer: 0
    },

    {
        question: "What should someone do during a nosebleed?",
        options: [
            "Tilt their head backwards",
            "Lie flat",
            "Sit upright and lean forward",
            "Drink hot water"
        ],
        answer: 2
    },

    {
        question: "Which of these could be a sign that someone needs emergency medical help?",
        options: [
            "Severe difficulty breathing",
            "A small scratch",
            "A mild itch",
            "A tiny bruise"
        ],
        answer: 0
    }

];


let beginnerScore = 0;
let beginnerIndex = 0;


function startBeginnerQuiz() {

    beginnerScore = 0;
    beginnerIndex = 0;

    beginnerQuiz.sort(
        () => Math.random() - 0.5
    );

    showBeginnerQuestion();
}


function showBeginnerQuestion() {

    if (beginnerIndex >= beginnerQuiz.length) {

        finishBeginnerQuiz();

        return;
    }


    const q =
        beginnerQuiz[beginnerIndex];


    const quizArea =
        document.getElementById("interactiveQuiz");


    quizArea.style.display = "block";


    document.getElementById("quizQuestion").textContent =
        q.question;


    const options =
        document.getElementById("quizOptions");


    options.innerHTML = "";


    q.options.forEach(function(option, index) {

        const button =
            document.createElement("button");


        button.textContent =
            `${index + 1}. ${option}`;


        button.className =
            "test-button";


        button.onclick = function() {

            if (index === q.answer) {

                beginnerScore++;

            }

            beginnerIndex++;

            showBeginnerQuestion();

        };


        options.appendChild(button);

    });

}


function finishBeginnerQuiz() {

    updateScores(
        beginnerScore,
        beginnerQuiz.length,
        "beginner"
    );


    alert(
        "Beginner Quiz Complete!\n\n" +
        "Score: " +
        beginnerScore +
        "/" +
        beginnerQuiz.length
    );


    document.getElementById("interactiveQuiz")
        .style.display = "none";


    updateQuizScoreDisplay();

}