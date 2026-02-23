let movies = [];
let nextId = 1;

function addMovie() {
    const title = document.getElementById("title").value.trim();
    const year = document.getElementById("year").value.trim();

    if (title === "" || year === "") {
        alert("Completa todos los campos.");
        return;
    }

    movies.push({ id: nextId++, title, year });
    document.getElementById("title").value = "";
    document.getElementById("year").value = "";
    renderMovies();
}

function renderMovies() {
    const container = document.getElementById("movie-list");
    container.innerHTML = "";

    movies.forEach(movie => {
        const div = document.createElement("div");
        div.className = "movie-item";
        div.innerHTML = `
            <span><strong>${movie.title}</strong> (${movie.year})</span>
        `;
        container.appendChild(div);
    });
}
