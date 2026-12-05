var genreMovies = getMovies();
var genreHTML = "";
genres.forEach(function (genre) {
    var list = genreMovies.filter(function (movie) { return movie.genre === genre; });
    genreHTML += `<section class="genre-block"><h2>${escapeHtml(genre)}</h2>
        <div class="movie-grid">${list.map(makeMovieCard).join("")}</div></section>`;
});
document.getElementById("genreSections").innerHTML = genreHTML;
