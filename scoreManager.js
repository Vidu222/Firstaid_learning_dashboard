// ==========================================
// FIRST AID QUIZ SCORE MANAGER
// ==========================================


// Get the currently logged-in user
// NOTE: we key on email (not username) because usernames aren't
// guaranteed to be unique — two different people could both be
// "Sam". Email is what actually identifies the account.
function getCurrentUser() {

    const email = localStorage.getItem("email");

    if (email) {
        return email.toLowerCase().trim();
    }

    return "guest";
}


function getUserScoreKey() {

    const username = getCurrentUser();

    return "quizScores_" + username;
}


// ==========================================
// GET USER'S SAVED SCORES
// ==========================================

function getQuizScores() {

    const key = getUserScoreKey();

    const savedScores =
        localStorage.getItem(key);

    if (!savedScores) {
        return [];
    }

    return JSON.parse(savedScores);
}


// ==========================================
// SAVE QUIZ SCORE
// ==========================================

function updateScores(
    correctAnswers,
    totalQuestions,
    level
) {

    const scores = getQuizScores();

    const now = new Date();

    const result = {

        level: level,

        score: correctAnswers,

        total: totalQuestions,

        percentage:
            Math.round(
                (correctAnswers / totalQuestions) * 100
            ),

        timestamp:
            now.getTime(),

        date:
            now.toISOString().split("T")[0]

    };


    scores.push(result);


    // Save ONLY for this user
    localStorage.setItem(
        getUserScoreKey(),
        JSON.stringify(scores)
    );


    return result;
}


// ==========================================
// TODAY'S SCORES
// ==========================================

function getTodayScores() {

    const today =
        new Date().toISOString().split("T")[0];


    return getQuizScores().filter(function(result) {

        return result.date === today;

    });
}


// ==========================================
// THIS WEEK'S SCORES
// ==========================================

function getWeekScores() {

    const now = new Date();

    const day = now.getDay();

    const difference =
        day === 0 ? -6 : 1 - day;


    const startOfWeek =
        new Date(now);


    startOfWeek.setDate(
        now.getDate() + difference
    );


    startOfWeek.setHours(
        0,
        0,
        0,
        0
    );


    return getQuizScores().filter(function(result) {

        return result.timestamp >=
            startOfWeek.getTime();

    });
}


// ==========================================
// THIS MONTH'S SCORES
// ==========================================

function getMonthScores() {

    const now = new Date();

    const currentMonth =
        now.getMonth();

    const currentYear =
        now.getFullYear();


    return getQuizScores().filter(function(result) {

        const resultDate =
            new Date(result.timestamp);


        return (
            resultDate.getMonth() === currentMonth &&
            resultDate.getFullYear() === currentYear
        );

    });
}


// ==========================================
// ADD ALL CORRECT ANSWERS
// ==========================================

function calculateTotalScore(results) {

    return results.reduce(
        function(total, result) {

            return total + result.score;

        },
        0
    );
}


// ==========================================
// TODAY SCORE
// ==========================================

function getTodayScore() {

    return calculateTotalScore(
        getTodayScores()
    );

}


// ==========================================
// WEEK SCORE
// ==========================================

function getWeekScore() {

    return calculateTotalScore(
        getWeekScores()
    );

}


// ==========================================
// MONTH SCORE
// ==========================================

function getMonthScore() {

    return calculateTotalScore(
        getMonthScores()
    );

}


// ==========================================
// TOTAL QUIZZES
// ==========================================

function getQuizCount() {

    return getQuizScores().length;

}


// ==========================================
// BEST SCORE
// ==========================================

function getHighestPercentage() {

    const scores =
        getQuizScores();


    if (scores.length === 0) {
        return 0;
    }


    return Math.max(
        ...scores.map(function(result) {

            return result.percentage;

        })
    );
}


// ==========================================
// CLEAR CURRENT USER'S SCORES
// ==========================================

function clearQuizScores() {

    localStorage.removeItem(
        getUserScoreKey()
    );

}