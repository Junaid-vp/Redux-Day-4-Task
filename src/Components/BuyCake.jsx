import React from "react";
import { useDispatch, useSelector } from "react-redux";

function BuyCake() {
  const value = useSelector((state) => {
    return state.buyCake.noOfCakes;
  });
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Number Of Cake : {value}</h3>
      <button
        onClick={() => {
          dispatch({ type: "BuyCake" });
        }}
      >
        Buy Cake
      </button>
      <button
        onClick={() => {
          dispatch({ type: "AddCake" });
        }}
      >
        Add Cake
      </button>
    </div>
  );
}

export default BuyCake;
