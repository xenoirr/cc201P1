var reviewMovies = getMovies();
var reviewSelect = document.getElementById("reviewFilm");
reviewSelect.innerHTML = '<option value="">Select a film</option>' +
    reviewMovies.map(function (movie) {
        return `<option value="${escapeHtml(movie.title)}">${escapeHtml(movie.title)}</option>`;
    }).join("");

function showAllReviews() {
    var reviews = JSON.parse(localStorage.getItem("sineKulturaReviews") || "[]");
    var target = document.getElementById("allReviews");
    if (!reviews.length) {
        target.innerHTML = '<p class="muted">No reviews yet.</p>';
        return;
    }
    target.innerHTML = reviews.slice().reverse().map(function (review) {
        return `<article class="review-card">
            <h3>${escapeHtml(review.film)}</h3>
            <div class="stars">${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}</div>
            <small>By ${escapeHtml(review.name)}</small>
            <p>${escapeHtml(review.text)}</p>
        </article>`;
    }).join("");
}

document.getElementById("reviewForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var reviews = JSON.parse(localStorage.getItem("sineKulturaReviews") || "[]");
    reviews.push({
        film: reviewSelect.value,
        name: document.getElementById("reviewName").value.trim(),
        rating: document.getElementById("reviewRating").value,
        text: document.getElementById("reviewText").value.trim()
    });
    localStorage.setItem("sineKulturaReviews", JSON.stringify(reviews));
    this.reset();
    showAllReviews();
    alert("Your review has been submitted!");
});
showAllReviews();
