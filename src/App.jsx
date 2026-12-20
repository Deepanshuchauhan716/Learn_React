// import { useState } from "react";
// import { Component, Navbar, Footer } from "./ReactDepth/01-JSX";
// import { Mybutton } from "./ReactDepth/02-JSX";
// import { Counter, ShowData, DeleteItem, Inp, Display } from "./ReactDepth/03-JSX";
// import { MyComponent, UserList } from "./ReactDepth/04-JSX";
// import { SingleInp, MultipleInp } from "./ReactDepth/05-JSX";
// import { MyContext } from "./ReactDepth/ThemeContext";
// import { Child } from "./ReactDepth/Child";
import { useCounter } from "./ReactDepth/08-JSX";
import "./App.css";

function App() {

  const {count,increment,decrement,reset} = useCounter(0);

  return(
    <div>
      <h1>count : {count}</h1>
      <button onClick={increment} className="btn">+</button>
      <button onClick={decrement} className="btn">-</button>
      <button onClick={reset} className="btn">Reset</button>
    </div>
  );
}

export default App;
