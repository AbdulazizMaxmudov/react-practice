import React from "react";

export const EventComponent = () => {
  const handleClick = () => {
    alert("Button bosildi!");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("Input value:", e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Form yuborildi!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <button onClick={handleClick}>Click me</button>
      <input type="text" onChange={handleChange} placeholder="Type something..." />
      <button type="submit">Submit</button>
    </form>
  );
};
