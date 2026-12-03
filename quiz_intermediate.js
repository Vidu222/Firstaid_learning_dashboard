const intermediateQuiz = [

    {
        question: "Someone is unconscious and not breathing normally. What should you do?",
        options: [
            "Give them water",
            "Call 111 and begin CPR",
            "Put them in the recovery position",
            "Wait for them to wake up"
        ],
        answer: 1
    },

    {
        question: "What is the first priority when treating severe bleeding?",
        options: [
            "Give the person food",
            "Apply firm direct pressure",
            "Remove anything embedded in the wound",
            "Make them walk"
        ],
        answer: 1
    },

    {
        question: "Someone is choking but can still cough strongly. What should you encourage them to do?",
        options: [
            "Drink water",
            "Keep coughing",
            "Lie down",
            "Put their fingers in their mouth"
        ],
        answer: 1
    },

    {
        question: "What should you do if you suspect someone has broken their arm?",
        options: [
            "Try to straighten it",
            "Massage the injury",
            "Keep it still and support it",
            "Ask them to move it"
        ],
        answer: 2
    },

    {
        question: "What is the main purpose of the recovery position?",
        options: [
            "To stop bleeding",
            "To help keep the airway open",
            "To treat a broken bone",
            "To reduce swelling"
        ],
        answer: 1
    },

    {
        question: "What should you do if an object is embedded in a wound?",
        options: [
            "Pull it out",
            "Push it further in",
            "Leave it in place and seek medical help",
            "Wash it with alcohol"
        ],
        answer: 2
    },

    {
        question: "Which could be a sign of shock?",
        options: [
            "Pale, cool and clammy skin",
            "Increased appetite",
            "Very energetic behaviour",
            "Warm dry skin only"
        ],
        answer: 0
    },

    {
        question: "What should you avoid putting on a serious burn?",
        options: [
            "Cool running water",
            "A clean covering",
            "Butter or creams",
            "Appropriate medical treatment"
        ],
        answer: 2
    }

];


let intermediateScore = 0;
let intermediateIndex = 0;


function startIntermediateQuiz() {

    intermediateScore = 0;
    intermediateIndex = 0;

    intermediateQuiz.sort(
        () => Math.random() - 0.5
    );

    showIntermediateQuestion();

}


function showIntermediateQuestion() {

    if (
        intermediateIndex >=
        intermediateQuiz.length
    ) {

        finishIntermediateQuiz();

        return;
    }


    const q =
        intermediateQuiz[intermediateIndex];


    document.getElementById("interactiveQuiz")
        .style.display = "block";


    document.getElementById("quizQuestion")
        .textContent = q.question;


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

                intermediateScore++;

            }

            intermediateIndex++;

            showIntermediateQuestion();

        };


        options.appendChild(button);

    });

}


function finishIntermediateQuiz() {

    updateScores(
        intermediateScore,
        intermediateQuiz.length,
        "intermediate"
    );


    alert(
        "Semi-pro Quiz Complete!\n\n" +
        "Score: " +
        intermediateScore +
        "/" +
        intermediateQuiz.length
    );


    document.getElementById("interactiveQuiz")
        .style.display = "none";


    updateQuizScoreDisplay();

}