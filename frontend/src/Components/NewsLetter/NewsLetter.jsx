import React from 'react'
import './NewsLetter.css'
const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>GET EXCULSIVE OFFERS ON YOUR EMAIL</h1>
      <p>SUBSCRIBE TO OUR NEWSLETTER AND STAY UPDATED</p>
      <div>
        <input type="email" placeholder='Your Email id' />
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default NewsLetter
