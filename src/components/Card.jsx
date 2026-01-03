import React from 'react'

const Card = () => {
  return (
   <div className='Card'>
      <div class className='top'>
        <img src ="https://tse2.mm.bing.net/th/id/OIP.BHsDLmb5Z-pq2W2DwOaZCAHaGF?rs=1&pid=ImgDetMain&o=7&rm=3" alt=""></img>
          <button>Save</button>

      </div>
      <div className='center'>
        <h3>Amazon <span>5day to go</span></h3>
        <h2>Seniour Ui/UX designer</h2>
        <div className='tag'>
          <h4> Part Time </h4>
          <h4>Senior Designer</h4>
        </div>
      </div>
      <div className='bottom'>
        <div>
            <h3>$120/hr</h3>
            <p>Mumbai,India</p>
        </div>
        <button>Apply Now</button>
        
        </div>
      </div>
  )
}

export default Card
