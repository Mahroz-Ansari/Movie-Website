import React from 'react'

const About = () => {
  return (
    <div className='about'>
      <div className="aboutContainer">
        <div className="aboutCard">
          <div className="abtImage">
            <img src="https://cdn.britannica.com/53/93453-050-1EAA52AD/Leonardo-DiCaprio-Kate-Winslet-Titanic-James-Cameron.jpg" alt="" />
          </div>
          <div className="contentAbout">
            <div> <span>Director:</span> James Cameron. <br /> <span>Lead Cast: </span> Leonardo DiCaprio (Jack Dawson) and Kate Winslet (Rose DeWitt Bukater).<br /> <span>Accolades: </span> Won 11 Academy Awards, including Best Picture and Best Director. <br /> <span>Premise:</span> An epic romance unfolds between a free-spirited artist (Jack) and a constrained, upper-class young woman (Rose) who fall in love aboard the infamous luxury liner before it strikes an iceberg and sinks in the Atlantic Ocean.</div>
            <div className='strong'>
              <strong >Titanic (1997) is a legendary romantic disaster film written and directed by James Cameron. It chronicles the ill-fated maiden voyage of the RMS Titanic in 1912, blending historical tragedy with the fictional love story of Jack (Leonardo DiCaprio) and Rose (Kate Winslet).</strong>
            </div>
          </div>
        </div>
        <div className="aboutCard part2">
          <div className="contentAbout part2">
            <div> <span>Historical Accuracy: </span>  While the leads are fictional, Cameron went to great lengths for realism, including 12 dives to the actual shipwreck and building a nearly full-scale model of the ship. <br /> <span>Production: </span> With a budget of $200 million, it was the most expensive film ever made at the time of its release.<br /> <span>Legacy: </span> To commemorate the 100th anniversary of the sinking, a 3D version was released in April 2012 (the event mentioned in your image).</div>
            <div className='strong'>
              <strong>The movie follows the fictional love story of Jack Dawson (Leonardo DiCaprio), a penniless artist, and Rose DeWitt Bukater (Kate Winslet), a young socialite trapped in an engagement to a wealthy man. They meet and fall in love aboard the RMS Titanic during its ill-fated maiden voyage in 1912. Their romance is cut short when the ship collides with an iceberg in the North Atlantic, turning their story into a fight for survival.</strong>
            </div>
          </div>
          <div className="abtImage">
            <img src="https://m.media-amazon.com/images/M/MV5BMTczNjU2MDU3MF5BMl5BanBnXkFtZTcwNzgwNDUzNw@@._V1_.jpg" alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default About