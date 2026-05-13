import React, { useEffect, useState, useRef } from "react";
import GlobalApi from "../services/GlobalApi";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original/";
const screenWidth = window.innerWidth;

function Slider() {

  const [movieList, setMovieList] = useState([]);
  const elementRef = useRef();

  useEffect(() => {
    getTrendingMovies();
  }, []);

  const getTrendingMovies = () => {
    GlobalApi.getTrendingVideos()
      .then((resp) => {
        setMovieList(resp.data.results);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // RIGHT SCROLL
  const sliderRight = () => {
    elementRef.current.scrollLeft += screenWidth - 110;
  };

  // LEFT SCROLL
  const sliderLeft = () => {
    elementRef.current.scrollLeft -= screenWidth - 110;
  };

  return (

    <div
      style={{
        position: "relative",
        background: "black",
        overflow: "hidden",
      }}
    >

      {/* LEFT ARROW */}
      {/* LEFT ARROW */}
<div
  onClick={sliderLeft}
  style={{
    position: "absolute",
    left: "20px",
    top: "45%",
    transform: "translateY(-50%)",
    color: "white",
    fontSize: "40px",
    zIndex: "999",
    cursor: "pointer",
    background: "rgba(0,0,0,0.5)",
    padding: "10px",
    borderRadius: "50%",
  }}
>
  ❮
</div>

{/* RIGHT ARROW */}
<div
  onClick={sliderRight}
  style={{
    position: "absolute",
    right: "20px",
    top: "45%",
    transform: "translateY(-50%)",
    color: "white",
    fontSize: "40px",
    zIndex: "999",
    cursor: "pointer",
    background: "rgba(0,0,0,0.5)",
    padding: "10px",
    borderRadius: "50%",
  }}
>
  ❯
</div>

      {/* SLIDER */}
      <div
        ref={elementRef}
        className="slider-container"
        style={{
          display: "flex",
          overflowX: "scroll",
          scrollBehavior: "smooth",

          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >

        {movieList.map((item, index) => {

          const imageUrl =
            item?.backdrop_path
              ? IMAGE_BASE_URL + item.backdrop_path
              : item?.poster_path
              ? IMAGE_BASE_URL + item.poster_path
              : "https://via.placeholder.com/1200x500";

          return (
            <img
              key={index}
              src={imageUrl}
              alt={item?.title || "movie"}
              className="slider-image"

              style={{
                minWidth: "100%",
                height: "400px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          );
        })}

      </div>

    </div>
  );
}

export default Slider;