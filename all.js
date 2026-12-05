var allMovies = getMovies();
document.getElementById("filmCount").textContent = "Total films: " + allMovies.length;
document.getElementById("allMovies").innerHTML =
    allMovies.map(makeMovieCard).join("");
