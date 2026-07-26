// ============================
// Select Elements
// ============================

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const error = document.getElementById("error");
const movieContainer = document.getElementById("movieContainer");
const bookmarkContainer = document.getElementById("bookmarkContainer");

// ============================
// Form Submit
// ============================

searchForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const query = searchInput.value.trim();

    if (query === "") {
        error.style.display = "block";
        return;
    }

    error.style.display = "none";

    fetchMovies(query);

});

// ============================
// Fetch Movies
// ============================

async function fetchMovies(query) {

    movieContainer.innerHTML = "<h2>Loading...</h2>";

    try {

        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${query}`
        );

        if (!response.ok) {
            throw new Error("Network Error");
        }

        const data = await response.json();

        displayMovies(data);

    }

    catch (err) {

        movieContainer.innerHTML =
            `<h2>Something went wrong!</h2>`;

        console.log(err);

    }

}

// ============================
// Display Movies
// ============================

function displayMovies(data) {

    const movies = data

        .filter(item => item.show.image)

        .map(item => {

            return `

            <div class="card">

                <img src="${item.show.image.medium}" alt="${item.show.name}">

                <div class="card-content">

                    <h3>${item.show.name}</h3>

                    <p><b>Language:</b> ${item.show.language}</p>

                    <p><b>Rating:</b>
                    ${item.show.rating.average || "N/A"}
                    </p>

                    <p><b>Type:</b>
                    ${item.show.type}
                    </p>

                    <button
                        onclick='addBookmark(${JSON.stringify(item.show)})'>
                        ⭐ Bookmark
                    </button>

                </div>

            </div>

            `;

        })

        .join("");

    movieContainer.innerHTML = movies;

}