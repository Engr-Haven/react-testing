import React, { useState } from "react";

function MyCompo() {
  const [name, setName] = useState(``);
  const [err, setErr] = useState(``);

  const nameUpdate = () => {
    const userNickName = prompt(`Enter your name mate!`);
    if (userNickName) {
      setName(`${userNickName}🌟`);
      setErr(``);
    } else {
      setErr(`Please, enter your name mate!`);
      setName(``);
    }
  };

  return (
    <div>
      {err ? (
        <p style={{ color: "red", fontWeight: "bold" }}>{err}</p>
      ) : (
        name && <p>{`Welcome, ${name}`}</p>
      )}
      <button onClick={nameUpdate}>Update your name</button>
    </div>
  );
}

export default MyCompo;
