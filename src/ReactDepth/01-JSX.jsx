// COMPONENT

// 🧩 Components: 0 to Advanced

// 🟢 Level 0: Component kya hai? (Basic Definition)
// Socho aapke paas ek Chhota Dabba hai jisme kuch design hai (jaise ek Button, ya ek Card).
// React mein is dabbe ko Component kehte hain.
// Aap is dabbe ko screen par jahan chahe rakh sakte ho. Aap isko baar-baar use kar sakte ho.


// 🟡 Level 1: Component banate kaise hain? (The Code)
// React mein Component bas ek JavaScript Function hota hai. Bas 2 rules hain:

// Naam Capital letter se shuru hona chahiye (jaise MyButton, Navbar).

// Andar se JSX (HTML jaisa code) return karna chahiye.

function Component(){
    return(
        <>
        <button>Click me</button>
        </>
    )
}

// 🧩 Components Level 2: Composition aur File Structure

// 1. Component ke andar Component (Nesting)
// React mein hum ek component ke andar doosre component ko bula sakte hain. Jaise ek Ghar (App) ke andar Kitchen (Component) aur Bedroom (Component) hote hain.

function Navbar(){
    return(
        <h2>Iam a navbar</h2>
    );
}

function Footer(){
    return(
        <h3>Iam a footer</h3>
    );
}

export {Component,Navbar,Footer};
