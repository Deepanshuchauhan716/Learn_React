// 🟢 Level 0: useEffect kya hai? (Why do we need it?)
// Jab humne State padhi thi, toh humne dekha ki jab state badalti hai, toh component re-render hota hai. Lekin, component ke andar kuch aise kaam hote hain jo sirf re-render se nahi hote.

// Real-life example:
// Maan lo aapka ek component hai jo Time (Ghadi) dikhata hai.
// Agar aap sirf setInterval use karenge, toh wo component re-render hone par bar-bar naye timers bana dega aur app hang ho jayega.
// Aapko kuch aisa chahiye jo component ke screen par aane par sirf ek baar chale.

// Aise kaam jo React ke normal rendering ke bahar hote hain, unhe Side Effects kehte hain. Inko handle karne ke liye hi useEffect banaya gaya hai.

// Side Effects kya hote hain?

// API se data laana (Data Fetching).

// Timers (setInterval/setTimeout) set karna.

// Browser ke title ko change karna.

// Directly DOM ko touch karna.

// Ek line mein: useEffect ek aisa hook hai jo component ke render hone ke baad kuch kaam karwata hai.

// 🟡 Level 1: useEffect ka Syntax (Kaise likhein?)

import { useEffect,useState } from "react";

function MyComponent(){
  useEffect(()=>{
    alert("Iam on the screen");

    return()=>{
      alert("Iam off the screen");
    }
  },[]);


  return(
    <h1>Hello deepanshu</h1>
  );
}

// 🟠 Level 2: Dependency Array (Kab chalega?)
// useEffect ke end mein jo square brackets [ ] hote hain, unhe Dependency Array kehte hain. Yeh array React ko batata hai ki aapka effect kab chalana hai.

// Iske 3 main cases hain:

// 1. Khaali Array [] (Sirf ek baar chalega)
// 2. Khaali nahi, koi Variable [count] (Jab wo badle)

// Kab chalta hai? Pehli baar jab page load hota hai, aur jab bhi count ki value badalti hai.

// Kab use karein? Jab aapko koi kaam karna ho sirf tab, jab koi specific data change ho (jaise count badne par title change karna).
// 3. Koi Array nahi (Har baar chalega)


// 🔴 Level 3: Cleanup Function (Saaf-Safai)
// 1. Problem kya hai? (Why Cleanup?)
// Maan lo aapne ek Timer lagaya hai jo har 1 second mein count badhata hai.
// Jab aap us component ko screen se hata dete ho (ya doosre page par chale jaate ho), toh kya us timer ko rukna chahiye? Haan!

// Agar timer nahi ruka, toh wo background mein chalta rahega, memory kha raha hoga, aur aapka app crash ho jayega. Ise Memory Leak kehte hain.

// 2. Solution: Cleanup Function
// useEffect humein ek option deta hai. Hum useEffect ke andar ek function return kar sakte hain. Jab component screen se hatega, React us function ko chala dega.


// 🔴 Level 4: API se Data Fetching (Real World)
// 1. Problem kya hai? (Why API in useEffect?)
// Agar aap fetch ko component ke andar direct likhoge, toh React har baar re-render hone par API call karega. Aapka server crash ho jayega.

// Isliye hum API call ko useEffect ke andar likhte hain aur [] (khaali array) use karte hain, taaki API call sirf ek baar ho (jab page load ho).


function UserList(){
  const[users,setUser] = useState([]);
  const[loading,setLoading] = useState(true);
  const[error,setError] = useState(null);

  useEffect(()=>{
    const fetchUser = async ()=>{

      try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
          throw new Error("Not data found");
        }

        const data = await response.json();
        setUser(data);
      }
      catch(err){
        setError(err);
      }finally{
        setLoading(false);
      }
    }
    fetchUser();
  },[]);

  if(loading) return <h2>Loading...</h2>;
  if(error) return <h2>Error : {error}</h2>;


  return(
    <div style={{padding:"20px"}}>
        <h2>User list</h2>
        <ul>
          {users.map((user)=>{
            return(
            <li key={user.id}>
              <strong>{user.name}</strong>
              <br></br>
              Email : {user.email}
            </li>
            );
          })}
        </ul>
    </div>
  );
}
export {MyComponent,UserList};
