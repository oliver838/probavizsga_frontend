import React from 'react'
import { useNavigate } from 'react-router-dom';

export const FoodCard = ({id,title,photo,categId,price}) => {

  return (
    <div className='cardBoxx'>
      <img src={photo} alt={photo} />
      <div className='content-containerr'>
    <h1>{title}</h1>
    <p>Price:{price}$</p>
      </div>
    </div>
  )
}
