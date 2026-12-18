import { useState } from "react";
import { Component, Navbar, Footer } from "./ReactDepth/01-JSX";
import { Mybutton } from "./ReactDepth/02-JSX";
import { Counter, ShowData, DeleteItem, Inp, Display } from "./ReactDepth/03-JSX";
import { MyComponent, UserList } from "./ReactDepth/04-JSX";
import { SingleInp, MultipleInp } from "./ReactDepth/05-JSX";
import { MyContext } from "./ReactDepth/ThemeContext";
import { Child } from "./ReactDepth/Child";

function App() {
    const [theme,setTheme] = useState("light");

    return(
      <MyContext.Provider value={{theme,setTheme}}>
        <div style={{backgroundColor: theme === "light" ? "#fff" : "#222",
          color:theme === "light" ? "#222" : "#fff",
          minHeight: "100vh", padding: "20px"
        }}>
          <h1>Theme : {theme}</h1>
          <button onClick={()=> setTheme(theme === "light" ? "dark" : "light")}>Toggle</button>
          <Child />
        </div>
      </MyContext.Provider>
    )
}

export default App;
