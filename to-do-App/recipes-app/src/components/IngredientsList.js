import React from "react";
import Ingredients from "./ingredients";

export default function IngredientsList({ list }) {
  return (
    <>
      <ul className="ingredients">
        {list.map((ingredient, i) => {
          <Ingredients key={i} {...ingredient} />;
        })}
      </ul>
    </>
  );
}
