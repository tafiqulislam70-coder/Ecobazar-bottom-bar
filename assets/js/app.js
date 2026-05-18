const searchInput = document.querySelector("#search-input");
const searchBar = document.querySelector("#search-bar");

// SHOW SEARCH BAR
searchInput.addEventListener("focus", function () {
    searchBar.classList.add("search_active");
});

// HIDE SEARCH BAR WHEN CLICK OUTSIDE
document.addEventListener("click", function (e) {

    if (
        !searchBar.contains(e.target) &&
        !searchInput.contains(e.target)
    ) {
        searchBar.classList.remove("search_active");
    }

});