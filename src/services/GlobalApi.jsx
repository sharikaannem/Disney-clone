import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const apiKey = "7fe1d0991bbc1b4f2b0eee83d748a834";

const getTrendingVideos = () =>
    axios.get(
        `${movieBaseUrl}/trending/all/day?api_key=${apiKey}`
    );
    const getMovieByGenreId = (id) =>
    axios.get(
        movieBaseUrl +
        "/discover/movie?api_key=" +
        apiKey +
        "&with_genres=" +
        id
    );

export default {
    getTrendingVideos,
    getMovieByGenreId
};