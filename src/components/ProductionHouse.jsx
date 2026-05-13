import React from 'react'

import Disney from './../assets/images/Disney.jpg'
import Marvel from './../assets/images/Marvel.jpg'
import Pixar from './../assets/images/Pixar.jpg'
import starwars from './../assets/images/starwars.jpg'
import geographic from './../assets/images/geographic.jpg'

import disneyvideo from './../assets/videos/disney.mp4'
import marvelvideo from './../assets/videos/marvel.mp4'
import pixarvideo from './../assets/videos/pixar.mp4'
import starwarsvideo from './../assets/videos/starwars.mp4'
import geographicvideo from './../assets/videos/geographic.mp4'

function ProductionHouse() {

    const productionHouseList = [
        {
            id: 1,
            image: Disney,
            video: disneyvideo,
        },
        {
            id: 2,
            image: Pixar,
            video: pixarvideo,
        },
        {
            id: 3,
            image: Marvel,
            video: marvelvideo,
        },
        {
            id: 4,
            image: starwars,
            video: starwarsvideo,
        },
        {
            id: 5,
            image: geographic,
            video: geographicvideo,
        }
    ]

    return (

        <div
            style={{
                display: "flex",
                gap: "20px",
                padding: "20px",
                background: "black",
                overflowX: "auto",
            }}
        >

            {productionHouseList.map((item) => (

                <div
                    key={item.id}

                    style={{
                        width: "250px",
                        height: "140px",
                        borderRadius: "10px",
                        overflow: "hidden",
                        position: "relative",
                        cursor: "pointer",
                        border: "3px solid gray",
                        flexShrink: 0,
                    }}
                >

                    {/* IMAGE */}
                    <img
                        src={item.image}
                        alt="production"

                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />

                    {/* VIDEO */}
                    <video
                        src={item.video}
                        autoPlay
                        loop
                        muted
                        playsInline

                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            opacity: 0,
                            transition: "0.3s ease",
                        }}

                        onMouseOver={(e) => {
                            e.target.style.opacity = 1;
                        }}

                        onMouseOut={(e) => {
                            e.target.style.opacity = 0;
                        }}
                    />

                </div>

            ))}

        </div>
    )
}

export default ProductionHouse