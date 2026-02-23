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
            <div>
                <button class="btn btn-add" onclick="editMovieById(${movie.id})">Editar</button>
                <button class="btn btn-delete" onclick="deleteMovieById(${movie.id})">Eliminar</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function editMovieById(id) {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;

    const newTitle = prompt("Nuevo título:", movie.title);
    const newYear = prompt("Nuevo año:", movie.year);

    if (newTitle !== null && newTitle.trim() !== "") {
        movie.title = newTitle.trim();
    }
    if (newYear !== null && newYear.trim() !== "") {
        movie.year = newYear.trim();
    }

    renderMovies();
}

function deleteMovieById(id) {
    movies = movies.filter(movie => movie.id !== id);
    renderMovies();
}
