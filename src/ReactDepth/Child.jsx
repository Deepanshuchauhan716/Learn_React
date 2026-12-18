import { useContext } from "react";
import { MyContext } from "./ThemeContext";

function Child() {
  const { theme } = useContext(MyContext);

  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "20px" }}>
      <h2>Main Child hoon!</h2>
      <p>Mera theme hai: {theme}</p>
    </div>
  )
}

export{Child};
