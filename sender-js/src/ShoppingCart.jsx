import React, { useState } from "react";

function ShoppingCart() {
  const [name, setName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleNumChange = (e) => {
    setPhoneNum(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedName = name.trim();
    const savedNum = phoneNum.trim();

    const userDataArr = JSON.parse(localStorage.getItem("MyData")) || [];

    const userData = {
      userNameData: savedName,
      userNumData: savedNum,
    };

    userDataArr.push(userData);

    localStorage.setItem("MyData", JSON.stringify(userDataArr));

    console.log(userDataArr);

    setName("");
    setPhoneNum("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Haruna Emeka"
      />

      <input
        type="tel"
        placeholder="+234 701 2345 678"
        value={phoneNum}
        onChange={handleNumChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ShoppingCart;
