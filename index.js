const questions = document.querySelectorAll('.faq-question');

questions.forEach((question) => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('img');

        // NEW: Loop through all questions to close any that are already open
        questions.forEach((otherQuestion) => {
            if (otherQuestion !== question) {
                const otherAnswer = otherQuestion.nextElementSibling;
                const otherIcon = otherQuestion.querySelector('img');

                // Force them to be hidden
                otherAnswer.classList.add('hidden');
                otherIcon.src = './assets/images/icon-plus.svg';
                otherIcon.alt = 'plus icon';
            }
        });

        // NOW: Toggle the current one as usual
        answer.classList.toggle('hidden');

        if (answer.classList.contains('hidden')) {
            icon.src = './assets/images/icon-plus.svg';
            icon.alt = 'plus icon';
        } else {
            icon.src = './assets/images/icon-minus.svg';
            icon.alt = 'minus icon';
        }
    });
});