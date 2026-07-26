// ==============================
// Local Storage
// ==============================

let bookmarks =
    JSON.parse(localStorage.getItem("bookmarks")) || [];

// ==============================
// Add Bookmark
// ==============================

function addBookmark(movie) {

    const exists = bookmarks.find(item => item.id === movie.id);

    if (exists) {

        alert("Movie already bookmarked!");
        return;

    }

    bookmarks.push(movie);

    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );

    displayBookmarks();

    alert("Movie Bookmarked Successfully!");

}

// ==============================
// Display Bookmarks
// ==============================

function displayBookmarks() {

    if (bookmarks.length === 0) {

        bookmarkContainer.innerHTML = `

            <h3 style="text-align:center;color:white;">
                No Bookmarks Yet 📚
            </h3>

        `;

        return;

    }

    const cards = bookmarks.map(movie => {

        return `

        <div class="card">

            <img src="${movie.image.medium}" alt="${movie.name}">

            <div class="card-content">

                <h3>${movie.name}</h3>

                <p><b>Language:</b> ${movie.language}</p>

                <p><b>Rating:</b>
                ${movie.rating.average || "N/A"}
                </p>

                <p><b>Type:</b>
                ${movie.type}
                </p>

                <button onclick="removeBookmark(${movie.id})">
                    ❌ Remove
                </button>

            </div>

        </div>

        `;

    }).join("");

    bookmarkContainer.innerHTML = cards;

}

// ==============================
// Remove Bookmark
// ==============================

function removeBookmark(id) {

    bookmarks = bookmarks.filter(movie => movie.id !== id);

    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );

    displayBookmarks();

}

// ==============================
// Load Bookmarks on Page Load
// ==============================

displayBookmarks();