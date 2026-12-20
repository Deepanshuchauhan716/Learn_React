// 🟢 Level 1: Custom Hook kya hai aur kyun banate hain?
// 1. Custom Hook kya hota hai?
// Custom Hook ek normal JavaScript function hota hai jiska naam use se shuru hota hai, aur jo React ke hooks (useState, useEffect) ko use karta hai.

// const { useState } = require("react");

// function useCounter(){
//   const [count , setCount] = useState(0);
//   const increment = ()=> setCount(count + 1);

//   return {count,increment};

// }

// 2. Kyun banate hain? (The Problem)
// Maan lo aapke app mein 3 alag-alag components hain, aur teeno ko LocalStorage mein data save karna hai.
// Agar aap har component mein useState + useEffect + localStorage.getItem/setItem ka code likhoge, toh wahi code 3 baar repeat hoga.

// Isse bachne ke liye hum us repetitive logic ko ek Custom Hook (useLocalStorage) mein daal dete hain. Ab teeno components bas ek line mein uska use kar sakte hain!



// 4. Custom Hook ke 3 Rules (Zaroori)
// Naam use se shuru hona chahiye: Jaise useCounter, useFetch, useLocalStorage. (React isi se pehchanta hai ki yeh ek hook hai).

// Andar React ke hooks use karo: Aap custom hook ke andar useState, useEffect wagera use kar sakte ho.

// Jo bhi chahiye wo return karo: Custom hook se aap ek value, ek object, ya ek array return kar sakte ho (jaise { count, increment }).

// 🟡 Level 2: Apna Pehla Custom Hook (useCounter)

// 1. Problem: Normal Counter (Bina Custom Hook ke)
// Maan lo aapko apne app mein 3 jagah counter chahiye (jaise Like Button, Cart Count, Notifications).
// Har jagah aapko yeh same code likhna padega:

import { useState } from "react";

function useCounter(initialValue = 0){
  const [count,setCount] = useState(initialValue);

  const increment = ()=> setCount(count + 1);
  const decrement = ()=> setCount(count - 1);

  const reset = ()=> setCount(initialValue);

  return {count,increment,decrement,reset};
}

export {useCounter};
