import React from 'react'
import './Programs.css'
import Program_1 from '../../Assets/Program_1.png'
import Program_2 from '../../Assets/Program_2.png'
import Program_3 from '../../Assets/Program_3.png'

const Programs = () => {
  return (
    <div className='programs'>
        <div className="Program">
            <img src={Program_1} alt=''></img>
        </div>
        <div className="Program">
            <img src={Program_2} alt=''></img>
        </div>
        <div className="Program">
            <img src={Program_3} alt=''></img>
        </div>
    </div>
  )
}

export default Programs
