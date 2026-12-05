var homeMovies = getMovies();
var featuredMovies = homeMovies.filter(function (movie) { return movie.trending; });
var hero = document.querySelector(".hero");
var heroCopy = document.querySelector(".hero-copy");
var heroPill = document.querySelector(".hero .pill");

if (featuredMovies.length) {
    var featured = featuredMovies[0];
    heroPill.textContent = "Trending Film";
    heroCopy.innerHTML = "<p>Featured Filipino film</p><h1>" + escapeHtml(featured.title) + "</h1>";
    if (featured.poster) {
        hero.style.backgroundImage = "linear-gradient(110deg, rgba(30,10,18,.20), rgba(30,10,18,.72)), url('" + featured.poster.replace(/'/g, "%27") + "')";
    }
} else {
    heroPill.textContent = "Discover Filipino Cinema";
    heroCopy.innerHTML = "<p>Discover stories from Philippine cinema.</p><h1>SINEKULTURA</h1>";
}

var moviesToShow = featuredMovies.length ? featuredMovies.slice(0, 4) : homeMovies.slice(0, 4);
document.querySelector(".section-heading h2").textContent = featuredMovies.length ? "Trending Films" : "You Might Like";
document.getElementById("homeMovies").innerHTML = moviesToShow.map(makeMovieCard).join("");
