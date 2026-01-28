import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { getCategories } from "../utils";
import { Card } from "../Components/Card";
import { IoIosSearch, IoMdHome } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export const Home = ({ setCategory }) => {
  const [categories, setCategories] = useState([]);
  const [word, setWord] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    getCategories(setCategories);
  }, []);
  
  categories && console.log(categories);

  return (
    <div className="container">
      <header>
        <h1>
          <IoMdHome color="#a6e5cdff" />
          Catering Service
        </h1>
      </header>
      <div className="search">
        <input
          className="inputSearch"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Search..."
          type="text"
        />
        <button onClick={()=>
    navigate(`/foodsBySearch/${word}`)} className="searchButton">
          <IoIosSearch size={18} />
        </button>
      </div>
      <div className="card-container">
        {categories &&
          categories.map((obj) => (
            <Card
              key={obj.id}
              id={obj.id}
              name={obj.name}
              photo={obj.photo}
              descr={obj.descr}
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
