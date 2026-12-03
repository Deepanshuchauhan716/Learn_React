// 🧩 Props: Component ko Data dena

// 1. Problem kya hai? (Why do we need Props?)
// Abhi tak humne jo components banaye, wo static the. Matlab, Header component hamesha "My Awesome App" hi dikhayega. Button hamesha "Click Me" hi dikhayega.

// Agar aapko ek aisa button chahiye jo kabhi "Login" bole, kabhi "Logout" bole, toh aapko naya component banana padega. Yeh bahut mehnat wala kaam hai.

// Solution: Hum component ko bolenge ki "Tum apna data bahar se lo." Us data ko hum Props kehte hain.


function Mybutton({text,color}){
    return(
        <button style={{backgroundColor : color}}>{text}</button>
    );
}

export {Mybutton};
