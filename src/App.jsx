import { useState } from "react";
import { Component ,Navbar,Footer} from "./ReactDepth/01-JSX";
import { Mybutton } from "./ReactDepth/02-JSX";
import { Counter ,ShowData,DeleteItem,Inp,Display} from "./ReactDepth/03-JSX";

function App(){
const[name,setName] = useState("");
    return(
        <div>
            {/* <Component></Component>
            <Navbar></Navbar>
            <Footer></Footer>
            <div>
                <Mybutton text="Login" color="green"></Mybutton>
            </div>
            <div>
              <Counter></Counter>
            </div>
            <ShowData></ShowData>
            <DeleteItem></DeleteItem>
            <Inp></Inp> */}
            <Inp setName={name}></Inp>
            <Display name={name}></Display>
        </div>

    )
}

export default App;
