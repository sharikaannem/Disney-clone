import React, { useEffect, useRef, useState } from 'react'
import GlobalApi from '../services/GlobalApi'
import MovieCard from './MovieCard'
import HrMovieCard from './HrMovieCard'

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function MovieList({ genreId, index }) {

    const [movieList, setMovieList] = useState([]);

    const sliderRef = useRef();

    useEffect(() => {
        if (genreId) {
            getMovieByGenreId();
        }
    }, [genreId]);

    const getMovieByGenreId = () => {

        GlobalApi.getMovieByGenreId(genreId)
            .then((resp) => {
                setMovieList(resp.data.results);
            })
            .catch((err) => {
                console.log("API ERROR:", err);
            });

    };

    // SCROLL RIGHT
    const slideRight = () => {

        if (sliderRef.current) {
            sliderRef.current.scrollLeft += 500;
        }

    };

    // SCROLL LEFT
    const slideLeft = () => {

        if (sliderRef.current) {
            sliderRef.current.scrollLeft -= 500;
        }

    };

    return (

        <div className="slider-container">

            {/* LEFT ARROW */}
            <FaChevronLeft
                className="slider-arrow left"
                onClick={slideLeft}
            />

            {/* RIGHT ARROW */}
            <FaChevronRight
                className="slider-arrow right"
                onClick={slideRight}
            />

            {/* MOVIE ROW */}
            <div
                className="movie-row"
                ref={sliderRef}
            >

                {movieList.map((item, i) => (

                    (index ?? 0) % 3 === 0 ? (

                        <HrMovieCard
                            key={item.id || i}
                            movie={item}
                        />

                    ) : (

                        <MovieCard
                            key={item.id || i}
                            movie={item}
                        />

                    )

                ))}

            </div>

        </div>

    );
}

export default MovieList;