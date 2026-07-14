import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const Errorpage = () => {
    const err = useRouteError()
    const navigate = useNavigate()
    const handleNavigate = () => {
        navigate(-1)
    }
    // console.log(err)
    return (
        <div className='errorContainer'>
            <div className="error">
                <div>{err.data}</div>
                <div>The page you were looking for could not be found</div>
                <p>Back to previous page</p>
                <button onClick={handleNavigate} className='btn'>Go Back</button>
            </div>
        </div>
    )
}

export default Errorpage