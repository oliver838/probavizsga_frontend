import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { getFoodsByCateg } from "../utils";
import { IoIosSearch, IoMdHome } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { Card } from "../Components/Card";
import { FoodCard } from "../Components/FoodCard";
import { useNavigate, useParams } from "react-router-dom";

export const Foods = () => {
  const { id } = useParams();
  const [foods, setFoods] = useState([]);

  const navigate = useNavigate();
  useEffect(() => {
    getFoodsByCateg(setFoods, id);
  }, []);
  foods && console.log(foods);

  return (
    <div className="container">
      <header>
        <h1 >
          <IoMdHome onClick={()=>navigate("/")} style={{cursor:"pointer"}} color="#a6e5cdff" />
          Our {foods.length > 0 && foods[0].categ_name}
        </h1>
      </header>
    
      <div className="card-container">
        {foods &&
          foods.map((obj) => (
            <FoodCard
              key={obj.id}
              id={obj.id}
              title={obj.title}
              photo={obj.photo}
              categId={obj.categId}
              price={obj.price}
            />
          ))}
      </div>
      <footer>
        <span className="spanWGap">
          <MdOutlineEmail />

          <p>catering@gmail.com</p>
        </span>
      </footer>
    </div>
  );
};
