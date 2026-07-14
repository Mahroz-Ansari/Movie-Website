import React from 'react'
import { useLoaderData, useNavigate } from 'react-router-dom'


const Moviedetails = () => {
    const moviedatadetails = useLoaderData()
    const { Poster, Title, Type, BoxOffice, imdbRating, Year, Plot, Awards, Runtime } = moviedatadetails ;

    if(!moviedatadetails) return <div> Loading... </div>

    const navigate = useNavigate()
    const handleNavigate = () => {
       return navigate(-1)
    }
    
    const truncateTitle = (title, maxLength) => {
        if (!title) return "";
        return title.length > maxLength ? title.substring(0, maxLength) + "..." : title;
    };

    return (
        <div className="cardContainer">
            <div className="movieCard">
                <div className="cardImage">
                    <img src={Poster} alt="" />
                </div>
                <div className="cardContent">
                    <div className="title">
                        <h4>{truncateTitle(Title, 15)}</h4>
                        <div className="year">
                            <div className='type'>{`#${Type}`}</div>
                            <div className='yer'>YEAR:{Year}</div>
                        </div>
                    </div>
                    <p className='plot'>{truncateTitle(Plot, 115)}</p>
                    <p>{Awards}</p>
                    <div className="rating">
                        <span>Rating: {imdbRating}</span>
                        <span>{Runtime}</span>
                        <span>{BoxOffice}</span>
                    </div>
                        <button onClick={handleNavigate}>Go Back</button>
                </div>
            </div>
        </div>
    )
}

export default Moviedetails