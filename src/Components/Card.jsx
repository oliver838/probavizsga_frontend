import React from 'react'
import { useNavigate } from 'react-router-dom';

export const Card = ({id,name,photo,descr}) => {
    const navigate = useNavigate()
    const handleClick = ()=>{
        navigate(`/foodsByCateg/${id}`)
    }
  return (
    <div onClick={()=>handleClick()} className='cardBox'>
      <img src={photo} alt={photo} />
      <div className='content-container'>
    <h1>{name}</h1>
    <p>{descr}</p>
      </div>
    </div>
  )
}
