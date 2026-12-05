var adminMovies = getMovies();
var genreSelect = document.getElementById("movieGenre");
var posterData = "";

genreSelect.innerHTML = '<option value="">Select genre</option>' +
    genres.map(function (genre) { return `<option value="${escapeHtml(genre)}">${escapeHtml(genre)}</option>`; }).join("");

function showPosterPreview(source) {
    var box = document.getElementById("posterPreviewBox");
    if (source) {
        box.innerHTML = '<img src="' + escapeHtml(source) + '" alt="Movie poster preview">';
        box.classList.add("has-image");
    } else {
        box.innerHTML = "<span>Poster preview will appear here</span>";
        box.classList.remove("has-image");
    }
}

document.getElementById("moviePosterUrl").addEventListener("input", function () {
    var url = this.value.trim();
    if (url) {
        posterData = url;
        showPosterPreview(url);
    } else if (!document.getElementById("moviePosterFile").files.length) {
        posterData = "";
        showPosterPreview("");
    }
});

document.getElementById("moviePosterFile").addEventListener("change", function () {
    var file = this.files[0];
    if (!file) return;
    if (!file.type.match(/^image\//)) {
        alert("Please choose an image file.");
        this.value = "";
        return;
    }
    if (file.size > 2 * 1024 * 1024) {
        alert("Please choose an image smaller than 2 MB. You can also paste an image URL.");
        this.value = "";
        return;
    }
    var reader = new FileReader();
    reader.onload = function (event) {
        posterData = event.target.result;
        document.getElementById("moviePosterUrl").value = "";
        showPosterPreview(posterData);
    };
    reader.readAsDataURL(file);
});

document.getElementById("removePosterButton").addEventListener("click", function () {
    posterData = "";
    document.getElementById("moviePosterUrl").value = "";
    document.getElementById("moviePosterFile").value = "";
    showPosterPreview("");
});

function renderAdminMovies() {
    var rows = document.getElementById("adminMovieRows");
    document.getElementById("adminFilmCount").textContent = "Total films: " + adminMovies.length;
    rows.innerHTML = adminMovies.map(function (movie, index) {
        return `<tr>
            <td>${escapeHtml(movie.title)}</td><td>${escapeHtml(movie.year)}</td>
            <td>${escapeHtml(movie.director)}</td><td>${escapeHtml(movie.genre)}</td>
            <td>${movie.trending ? '<span class="trending-tag">Trending</span>' : '—'}</td>
            <td><button class="action-button" onclick="editFilm(${index})">Edit</button>
            <button class="action-button delete-button" onclick="deleteFilm(${index})">Delete</button></td>
        </tr>`;
    }).join("");
}

function clearFilmForm() {
    document.getElementById("movieForm").reset();
    document.getElementById("editIndex").value = "-1";
    document.getElementById("formHeading").textContent = "Add New Film";
    document.getElementById("saveMovieButton").textContent = "Add Film";
    posterData = "";
    showPosterPreview("");
}

document.getElementById("movieForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var index = Number(document.getElementById("editIndex").value);
    var oldFilm = index >= 0 ? adminMovies[index] : {};
    var film = {
        title: document.getElementById("movieTitle").value.trim(),
        year: document.getElementById("movieYear").value,
        director: document.getElementById("movieDirector").value.trim(),
        genre: document.getElementById("movieGenre").value,
        synopsis: document.getElementById("movieSynopsis").value.trim(),
        poster: posterData || oldFilm.poster || "",
        trending: document.getElementById("movieTrending").checked
    };
    if (index < 0) adminMovies.push(film);
    else adminMovies[index] = film;
    saveMovies(adminMovies);
    clearFilmForm();
    renderAdminMovies();
    alert(index < 0 ? "Film added." : "Film updated.");
});

window.editFilm = function (index) {
    var film = adminMovies[index];
    document.getElementById("movieTitle").value = film.title;
    document.getElementById("movieYear").value = film.year;
    document.getElementById("movieDirector").value = film.director;
    document.getElementById("movieGenre").value = film.genre;
    document.getElementById("movieSynopsis").value = film.synopsis || "";
    document.getElementById("movieTrending").checked = !!film.trending;
    document.getElementById("editIndex").value = index;
    document.getElementById("formHeading").textContent = "Edit Film";
    document.getElementById("saveMovieButton").textContent = "Update Film";
    posterData = film.poster || "";
    document.getElementById("moviePosterUrl").value = posterData.indexOf("data:image/") === 0 ? "" : posterData;
    document.getElementById("moviePosterFile").value = "";
    showPosterPreview(posterData);
    window.scrollTo(0, 0);
};

window.deleteFilm = function (index) {
    if (confirm("Delete this film from the collection?")) {
        adminMovies.splice(index, 1);
        saveMovies(adminMovies);
        renderAdminMovies();
        clearFilmForm();
    }
};
document.getElementById("clearMovieButton").addEventListener("click", clearFilmForm);
renderAdminMovies();
