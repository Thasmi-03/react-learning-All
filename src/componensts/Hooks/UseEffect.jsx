import React, { useEffect, useState } from "react";

function UseEffect() {
 const [age, setAge] = useState(27);

 const setLog =() => {
  console.info ("word is logging...")
 };
  useEffect(setLog);

  function increase() {
    setAge(age + 1);
  }
  return (
    <div>
      <h2>Age: {age}</h2>
      <button style={style.btn} onClick={increase}>
        Increase by 1
      </button>
      <br />
      <input type="text" name="" id="" value={age}/>

      <hr />
    </div>
  );
}

const style = {
  btn: {
    backgroundColor: "#ccc",
    padding: "10px",
    borderRadius: "10px",
    cursork: "pointer",
  },
};

export default UseEffect;