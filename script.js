const STORAGE_KEY = "feedbackHubData";

let feedback =
    JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];

let selectedRating = 0;


/* ELEMENTS */

const form =
    document.getElementById(
        "feedbackForm"
    );

const ratingInput =
    document.getElementById(
        "rating"
    );

const starButtons =
    document.querySelectorAll(
        "#starPicker button"
    );

const feedbackList =
    document.getElementById(
        "feedbackList"
    );

const message =
    document.getElementById(
        "message"
    );



/* STAR RATING */

starButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            selectedRating =
                Number(
                    button.dataset.rating
                );

            ratingInput.value =
                selectedRating;


            starButtons.forEach(star => {

                star.classList.toggle(

                    "selected",

                    Number(
                        star.dataset.rating
                    ) <= selectedRating

                );

            });

        }
    );

});



/* SUBMIT FORM */

form.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        if (selectedRating === 0) {

            message.textContent =
                "Please select a rating.";

            message.style.color =
                "#c23535";

            return;
        }


        const newFeedback = {

            id: Date.now(),

            name:
                document
                    .getElementById("name")
                    .value
                    .trim(),

            email:
                document
                    .getElementById("email")
                    .value
                    .trim(),

            category:
                document
                    .getElementById("category")
                    .value,

            rating:
                selectedRating,

            comment:
                document
                    .getElementById("comment")
                    .value
                    .trim(),

            date:
                new Date()
                    .toLocaleString()

        };


        feedback.unshift(
            newFeedback
        );


        saveFeedback();

        render();


        form.reset();


        selectedRating = 0;

        ratingInput.value = 0;


        starButtons.forEach(
            star =>
                star.classList.remove(
                    "selected"
                )
        );


        message.textContent =
            "Thank you! Your feedback was submitted.";

        message.style.color =
            "#238636";


        setTimeout(() => {

            message.textContent = "";

        }, 3000);

    }
);



/* CLEAR ALL */

document
    .getElementById("clearAll")
    .addEventListener(
        "click",
        () => {

            if (feedback.length === 0)
                return;


            if (
                confirm(
                    "Are you sure you want to delete all feedback?"
                )
            ) {

                feedback = [];

                saveFeedback();

                render();

            }

        }
    );



/* DELETE ONE */

function deleteFeedback(id) {

    feedback =
        feedback.filter(
            item => item.id !== id
        );

    saveFeedback();

    render();
}



/* SAVE */

function saveFeedback() {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(feedback)

    );

}



/* RENDER EVERYTHING */

function render() {

    renderStats();

    renderList();

    renderDistribution();

}



/* STATISTICS */

function renderStats() {

    const total =
        feedback.length;


    const average =
        total

            ? feedback.reduce(
                (sum, item) =>
                    sum + item.rating,
                0
            ) / total

            : 0;


    const fiveStars =
        feedback.filter(
            item =>
                item.rating === 5
        ).length;


    document
        .getElementById(
            "totalFeedback"
        )
        .textContent = total;


    document
        .getElementById(
            "averageRating"
        )
        .textContent =
            average.toFixed(1);


    document
        .getElementById(
            "fiveStarCount"
        )
        .textContent =
            fiveStars;

}



/* FEEDBACK LIST */

function renderList() {

    if (feedback.length === 0) {

        feedbackList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    💬
                </div>

                <p>
                    No feedback yet.
                </p>

                <small>
                    Submit the first review.
                </small>

            </div>

        `;

        return;
    }


    feedbackList.innerHTML =

        feedback.map(item => `

            <article class="feedback-item">

                <div class="feedback-top">

                    <span class="feedback-name">

                        ${escapeHtml(
                            item.name
                        )}

                    </span>


                    <span class="rating">

                        ${"★".repeat(
                            item.rating
                        )}

                        ${"☆".repeat(
                            5 - item.rating
                        )}

                    </span>

                </div>


                <div class="feedback-meta">

                    ${escapeHtml(
                        item.category
                    )}

                    •
                    ${escapeHtml(
                        item.date
                    )}

                </div>


                <p class="feedback-comment">

                    ${escapeHtml(
                        item.comment
                    )}

                </p>


                <button
                    class="delete-btn"
                    onclick="deleteFeedback(${item.id})"
                >

                    Delete

                </button>

            </article>

        `).join("");

}



/* RATING DISTRIBUTION */

function renderDistribution() {

    const container =
        document.getElementById(
            "ratingDistribution"
        );


    const total =
        feedback.length;


    container.innerHTML =

        [5, 4, 3, 2, 1]
            .map(rating => {

                const count =
                    feedback.filter(
                        item =>
                            item.rating === rating
                    ).length;


                const percentage =
                    total

                        ? (
                            count / total
                        ) * 100

                        : 0;


                return `

                    <div
                        class="distribution-row"
                    >

                        <span>
                            ${rating} ★
                        </span>


                        <div class="bar">

                            <div
                                class="bar-fill"
                                style="
                                    width:${percentage}%
                                "
                            ></div>

                        </div>


                        <span>
                            ${count}
                        </span>

                    </div>

                `;

            })
            .join("");

}



/* SECURITY */

function escapeHtml(value) {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}



/* START WEBSITE */

render();