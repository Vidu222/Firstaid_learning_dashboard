const advancedQuiz = [

    {
        question: "What is the correct depth for adult CPR compressions?",
        options: [
            "1 cm",
            "3-4 cm",
            "5-6 cm",
            "10 cm"
        ],
        answer: 2
    },

    {
        question: "What is the FIRST step in treating severe bleeding?",
        options: [
            "Tourniquet",
            "Direct pressure",
            "Bandage",
            "Call emergency services"
        ],
        answer: 1
    },

    {
        question: "What is the safest way to help a choking infant?",
        options: [
            "Heimlich manoeuvre",
            "Back blows + chest thrusts",
            "Shake them",
            "Give water"
        ],
        answer: 1
    },

    {
        question: "A person suddenly develops facial drooping, arm weakness and difficulty speaking. What should you suspect?",
        options: [
            "A broken bone",
            "A stroke",
            "A minor burn",
            "A nosebleed"
        ],
        answer: 1
    },

    {
        question: "A person is unconscious and not breathing normally. What is the most appropriate response?",
        options: [
            "Give them water",
            "Call 111 and begin CPR",
            "Place them in the recovery position",
            "Wait for them to wake up"
        ],
        answer: 1
    },

    {
        question: "A person has severe bleeding that does not stop with direct pressure. What should you do?",
        options: [
            "Remove the dressing repeatedly",
            "Call 111 and continue appropriate bleeding control",
            "Give them food",
            "Ask them to walk"
        ],
        answer: 1
    },

    {
        question: "A person has difficulty breathing and swelling after exposure to an allergen. What should you do?",
        options: [
            "Give them only water",
            "Call 111 and assist with their prescribed adrenaline auto-injector if available",
            "Ask them to walk around",
            "Wait for the swelling to disappear"
        ],
        answer: 1
    },

    {
        question: "A person has fallen from a height and you suspect a spinal injury. What should you do?",
        options: [
            "Ask them to stand",
            "Move their neck to check for movement",
            "Keep them still and call 111",
            "Give them food"
        ],
        answer: 2
    },

    {
        question: "Why is checking the scene important before providing first aid?",
        options: [
            "To find out who caused the accident",
            "To make sure you and the casualty are safe",
            "To avoid calling emergency services",
            "To determine the person's age"
        ],
        answer: 1
    }

];

let advScore = 0;
let advIndex = 0;

function startAdvancedQuiz() {
    advScore = 0;
    advIndex = 0;
    advancedQuiz.sort(
        () => Math.random() - 0.5
    );
    askAdvancedQuestion();
}

function askAdvancedQuestion() {
    if (
        advIndex >=
        advancedQuiz.length
    ) {

        finishAdvancedQuiz();

        return;
    }


    const q =
        advancedQuiz[advIndex];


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

                advScore++;

            }

            advIndex++;

            askAdvancedQuestion();

        };


        options.appendChild(button);

    });

}


function finishAdvancedQuiz() {

    updateScores(
        advScore,
        advancedQuiz.length,
        "advanced"
    );


    alert(
        "Pro Quiz Complete!\n\n" +
        "Score: " +
        advScore +
        "/" +
        advancedQuiz.length
    );


    document.getElementById("interactiveQuiz")
        .style.display = "none";


    updateQuizScoreDisplay();

}
