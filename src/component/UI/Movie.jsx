import { NavLink, useLoaderData } from 'react-router-dom'

const Movie = () => {

  const moviedata = useLoaderData()
  // console.log(moviedata)

  if(!moviedata) return <div> Loading... </div>
  return (
      <div className="movie">
        {moviedata.Search.map((cur) => {
            const { imdbID, Poster } = cur;
            return (<div key={imdbID} className='card'>
              <div className="movieImage">
                <img src={Poster} alt="" />
              </div>
              <NavLink to={`${imdbID}`}>
                <button>Watch Now</button>
              </NavLink>
            </div>)
          })
        }
      </div>
  )
}


export default Movie