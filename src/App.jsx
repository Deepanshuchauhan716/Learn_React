import { Component ,Navbar,Footer} from "./ReactDepth/01-JSX";
import { Mybutton } from "./ReactDepth/02-JSX";

function App(){
    return(
        <div>
            <Component></Component>
            <Navbar></Navbar>
            <Footer></Footer>
            <div>
                <Mybutton text="Login" color="green"></Mybutton>
            </div>
        </div>

    )
}

export default App;
