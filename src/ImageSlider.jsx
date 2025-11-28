import React, { useState, useEffect } from "react";
import {data} from "./constants";


const ImageSlider = () => {

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const handlePreviousClick = () => {

        setActiveImageIndex( !activeImageIndex ? data.length -1 : activeImageIndex -1)
    }
    const handleNextClick = () => {
        setActiveImageIndex((activeImageIndex + 1) % data.length);
    }

    useEffect(() => {
        let timer = setTimeout(() => {
            handleNextClick();
        }, 5000);
        return () => {
            clearTimeout(timer);
        }
    }, [activeImageIndex])
    return (
        <div className="flex justify-center">
            <button className="font-bold p-4 m-10" onClick={handlePreviousClick}>Previous</button>
            {data.map((url, i) => (

            <img key={url} src={url} className={ `w-[700px] h-[500px] object-contain ${activeImageIndex === i ? "block" : "hidden"}`} alt="wallpaper" />
            ))}
             <button  className="font-bold p-4 m-10" onClick={handleNextClick}>Next</button>
        </div>
    )
}

export default ImageSlider;