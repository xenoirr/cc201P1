// Shared navigation, search, and movie-card functions.
(function () {
    var header = document.getElementById("site-header");
    if (header) {
        var current = location.pathname.split("/").pop() || "index.html";
        header.innerHTML = `
            <header class="site-header">
                <a class="brand" href="index.html">SINEKULTURA</a>
                <div class="search-area">
                    <input id="siteSearch" type="search" placeholder="⌕  Search Films" autocomplete="off">
                    <div id="searchResults" class="search-results"></div>
                </div>
                <nav class="main-nav">
                    <a href="index.html" class="${current === "index.html" ? "active" : ""}">Home</a>
                    <a href="all.html" class="${current === "all.html" ? "active" : ""}">All</a>
                    <a href="genres.html" class="${current === "genres.html" ? "active" : ""}">Genres</a>
                    <a href="reviews.html" class="${current === "reviews.html" ? "active" : ""}">Reviews</a>
                    <a href="about.html" class="${current === "about.html" ? "active" : ""}">About</a>
                    <a href="admin-login.html" class="${current === "admin-login.html" || current === "admin.html" ? "active" : ""}">Admin</a>
                </nav>
            </header>`;
    }

    window.getCurrentMovies = function () {
        return getMovies();
    };

    window.makeMovieCard = function (movie, index) {
        var posterName = movie.title.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".jpg";
        var imagePath = movie.poster || ("images/" + posterName);
        return `<a class="movie-card" href="movie.html?id=${encodeURIComponent(movie.title)}">
            <div class="poster">
                <img src="${imagePath}" alt="${escapeHtml(movie.title)}"
                    onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=&quot;poster-placeholder&quot;>Film Poster</div>'">
            </div>
            <h3>${escapeHtml(movie.title)}</h3>
            <p>${escapeHtml(movie.year)} · ${escapeHtml(movie.director)}</p>
        </a>`;
    };

    window.escapeHtml = function (value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
            return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
        });
    };

    var RECENT_SEARCHES_KEY = "sinekulturaRecentSearches";
    var MAX_RECENT_SEARCHES = 6;
    function getRecentSearches() {
        try { var saved=JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY)||"[]"); return Array.isArray(saved)?saved:[]; }
        catch(error) { return []; }
    }
    function saveRecentSearch(query) {
        query=String(query||"").trim(); if(!query) return;
        var recent=getRecentSearches().filter(function(item){return item.toLowerCase()!==query.toLowerCase();});
        recent.unshift(query); localStorage.setItem(RECENT_SEARCHES_KEY,JSON.stringify(recent.slice(0,MAX_RECENT_SEARCHES)));
    }
    function showRecentSearches() {
        var results=document.getElementById("searchResults"); if(!results) return;
        var recent=getRecentSearches();
        results.innerHTML='<div class="recent-heading"><span>RECENT SEARCHES</span>'+(recent.length?'<button type="button" class="clear-recent">Clear</button>':'')+'</div>'+
            (recent.length?recent.map(function(item){return '<button type="button" class="recent-search-item" data-recent-query="'+escapeHtml(item)+'"><span class="recent-clock">↺</span>'+escapeHtml(item)+'</button>';}).join(""):'<p class="recent-empty">Your recent searches will appear here.</p>');
        results.classList.add("show");
    }
    function showSearchMatches(rawQuery) {
        var query=rawQuery.toLowerCase().trim(), results=document.getElementById("searchResults"); if(!results) return;
        if(!query){showRecentSearches();return;}
        var matches=getMovies().filter(function(movie){return movie.title.toLowerCase().includes(query)||movie.director.toLowerCase().includes(query)||movie.genre.toLowerCase().includes(query);}).slice(0,10);
        results.innerHTML='<div class="recent-heading">SEARCH RESULTS</div>'+(matches.length?matches.map(function(movie){return '<a class="search-match" data-search-query="'+escapeHtml(rawQuery.trim())+'" href="movie.html?id='+encodeURIComponent(movie.title)+'">'+escapeHtml(movie.title)+' <span class="muted">· '+escapeHtml(movie.year)+'</span></a>';}).join(""):'<p>No films found.</p>');
        results.classList.add("show");
    }
    document.addEventListener("click",function(event){
        var box=document.querySelector(".search-area"),results=document.getElementById("searchResults");
        if(event.target.closest&&event.target.closest(".clear-recent")){localStorage.removeItem(RECENT_SEARCHES_KEY);showRecentSearches();return;}
        var recentButton=event.target.closest&&event.target.closest("[data-recent-query]");
        if(recentButton){var input=document.getElementById("siteSearch"),q=recentButton.getAttribute("data-recent-query");input.value=q;showSearchMatches(q);return;}
        var match=event.target.closest&&event.target.closest(".search-match"); if(match) saveRecentSearch(match.getAttribute("data-search-query"));
        if(box&&results&&!box.contains(event.target)) results.classList.remove("show");
    });
    document.addEventListener("focusin",function(event){if(event.target.id==="siteSearch")showSearchMatches(event.target.value);});
    document.addEventListener("keydown",function(event){
        if(event.target.id!=="siteSearch")return;
        if(event.key==="Enter"&&event.target.value.trim()){saveRecentSearch(event.target.value);showRecentSearches();}
        if(event.key==="Escape"){var results=document.getElementById("searchResults");if(results)results.classList.remove("show");}
    });
    document.addEventListener("input",function(event){if(event.target.id==="siteSearch")showSearchMatches(event.target.value);});
})();
