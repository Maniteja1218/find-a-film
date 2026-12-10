
async function getMovies(endpoint) {
    const url = `${API_URL}${endpoint}?api_key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }

    const data = await response.json();

    return data.results;
}

async function getTrendingMovies() {
    return await getMovies("/trending/movie/week");
}

async function getPopularMovies() {
    return await getMovies("/movie/popular");
}

async function searchMovies(query) {
    const url = `${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to search movies");
    }

    const data = await response.json();

    return data.results;
}

async function getMovieDetails(movieId) {
    const url = `${API_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch movie details");
    }

    const data = await response.json();

    return data;
}

async function getMovieGenres() {
    const url = `${API_URL}/genre/movie/list?api_key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch genres");
    }

    const data = await response.json();

    return data.genres;
}

async function getFilteredMovies(genre, year) {
    const params = new URLSearchParams();

    params.append("api_key", API_KEY);
    params.append("sort_by", "popularity.desc");

    if (genre) {
        params.append("with_genres", genre);
    }

    if (year) {
        params.append("primary_release_year", year);
    }

    const url = `${API_URL}/discover/movie?${params.toString()}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch filtered movies");
    }

    const data = await response.json();

    return data.results;
}
