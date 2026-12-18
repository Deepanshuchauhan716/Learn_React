// 🟢 Level 1: Context API kya hai aur kyun chahiye?
// 1. Problem kya hai? (Prop Drilling)
// Maan lo aapke ghar mein 4 floor hain:

// Floor 1 (App): Aapke Dadaji hain. Unke paas WiFi ka Password hai.

// Floor 2 (Parent A): Aapke Papa hain.

// Floor 3 (Parent B): Aapke Chacha hain.

// Floor 4 (Child): Aap ho.

// Aapko WiFi chahiye.
// React mein data hamesha upar se neeche (top to bottom) jaata hai. Toh Dadaji (App) ko pehle Papa (Parent A) ko password dena padega, phir Papa ko Chacha ko, phir Chacha ko aapko.

// Agar ghar mein 10 floor hote, toh password 10 baar props ke through bhejna padta. Isko Prop Drilling kehte hain. Yeh code ko bahut ganda aur mushkil bana deta hai.

// 2. Solution: Context API (WiFi Router)
// Context API kehta hai: "Bhai, itna jhanjhat kyun? Main ek WiFi Router laga deta hoon."

// Ab Dadaji (App) ne Router mein Password daal diya.
// Aap (Child) 4th floor par ho, aapne seedha Router se connect kar liya. Beech ke floors (Papa, Chacha) ko pareshan karne ki zaroorat hi nahi padi!

// Context API matlab:
// Ek aisa dabba (Provider) banana jisme data rakho, aur us dabbe ko poore app ke bahar rakh do. Ab jise bhi data chahiye, wo seedha us dabbe se le lega, bina props ke.


// 🟡 Level 2: createContext aur Provider (Data ka Dabba banana)

// 🟡 Level 2: createContext aur Provider (Data ka Dabba banana)

import { createContext, useContext } from "react";

export const MyContext = createContext();

// Kya hai? Yeh ek khaali dabba (Context) bana diya.

// Kyun? Taaki hum iske andar data rakh sakein aur baad mein koi bhi component isko use kar sake.

// 2. Provider ke andar App ko lapeto (Data dena)

// Ab humein is khaali dabbe (MyContext) mein data daalna hai, aur poore app ko uske andar lapetna hai.

// App.jsx mein:

function App(){
  const username = "Deepanshu";

  return(
    <MyContext.Provider value={username}>
      {/* component here */}
      {/* value mein object bhi bhej sakte ho */}
    </MyContext.Provider>
  )
}


// 🟠 Level 3: useContext (Data nikalna)
// 1. useContext kya hai?
// Yeh ek React hook hai jo seedha Context ke andar jhaank kar data nikal leta hai. Aapko props ki zaroorat nahi padti.

function DeepChild(){
  const username = useContext(MyContext);

  return(
    <h1>Hello {username}</h1>
  )
}
