import React from 'react'
import './Campus.css'
import gallery1 from '../../Assets/gallery1.png'
import gallery2 from '../../Assets/gallery2.png'
import gallery3 from '../../Assets/gallery3.png'
import galler4 from '../../Assets/gallery4.png'

const Campus = () => {
  return (

    <div className='campus'>
        
        <>
        <div className="Campus_img">
            <img src={gallery1} alt=''></img>
        </div>
        <div className="Campus_img">
            <img src={gallery2} alt=''></img>
        </div>
        <div className="Campus_img">
            <img src={gallery3} alt=''></img>
        </div>
        <div className="Campus_img">
            <img src={galler4} alt=''></img>
        </div>
        </>
    </div>
  )
}

export default Campus
