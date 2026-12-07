
async function loadQuestions() {
    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const resultElement = document.getElementById("result");

    try {
        const response = await fetch("questions.json");

        if (!response.ok) {
            throw new Error("Could not load questions.json");
        }

        const data = await response.json();
        const question = data.questions[0];

        questionElement.textContent = question.question;
        answersElement.replaceChildren();

        question.answers.forEach((answer) => {
            const button = document.createElement("button");

            button.type = "button";
            button.textContent = `${answer.id}. ${answer.text}`;

            button.addEventListener("click", () => {
                const outcome = chooseRandomAnswer(question.answers);

                resultElement.textContent =
                    `You chose ${answer.text} The outcome is: ${outcome.text}`;
            });

            answersElement.appendChild(button);
        });
    } catch (error) {
        console.error(error);
        questionElement.textContent =
            "Couldn't load the question. Check your local server and JSON file.";
    }
}

function chooseRandomAnswer(answers) {
    const totalWeight = answers.reduce(
        (total, answer) => total + answer.weight,
        0
    );

    if (
        totalWeight <= 0 ||
        answers.some(answer =>
            !Number.isFinite(answer.weight) || answer.weight < 0
        )
    ) {
        throw new Error("Answer weights must be valid and total more than zero.");
    }

    let randomNumber = Math.floor(Math.random() * totalWeight);

    for (const answer of answers) {
        if (randomNumber < answer.weight) {
            return answer;
        }

        randomNumber -= answer.weight;
    }
}

loadQuestions();
