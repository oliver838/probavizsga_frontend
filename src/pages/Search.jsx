import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { foodsBySearch, getFoodsByCateg } from "../utils";
import { IoIosSearch, IoMdHome } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { Card } from "../Components/Card";
import { FoodCard } from "../Components/FoodCard";
import { useNavigate, useParams } from "react-router-dom";

export const Search = () => {
  const { word } = useParams();
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    foodsBySearch(setFoods, word);
  }, []);
  foods && console.log(foods);

  return (
    <div className="container">
      <header>
        <h1 onClick={navigate("/")}>
          <IoMdHome
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
            color="#a6e5cdff"
          />
          Searched Results: {word}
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
