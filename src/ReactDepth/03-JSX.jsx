// 🧠 State: 0 to Advanced (Complete Masterclass)

// 🟢 Level 0: State kya hai? (The Concept)
// State ek memory (yaaddasht) hai jo data ko store karti hai.
// Aapke component ko agar koi data yaad rakhna hai jo samay ke saath badal sakta hai (jaise counter ka number, input box ka text, light ka on/off), toh aap State ka use karte hain.


// 🟡 Level 1: State kaise banate hain? (useState Hook)
// State banane ke liye React humein ek function deta hai jise useState kehte hain


import { use, useState } from "react";

// const [value, setValue] = useState(initialValue);

function Counter() {
  // useState(0) ka matlab: Shuruaati value (initial value) 0 hai.
  // count = current value
  // setCount = function jo value ko badalta hai

  const [count, SetCount] = useState(0);

  return (
    <>
      <h1>Count is : {count}</h1>
      <button onClick={function () {
        SetCount(count + 1);
      }}>Click me </button>
    </>
  )
}

// 🟡 Level 2: State ko Update karna (The Right Way)
// State ko update karne ke mainly 2 tarike hote hain. Ek normal, aur ek advanced.

// 1. Direct Update (Jo aapne abhi tak kiya)
// Jab aapko state mein ekdum nayi value daalni ho, toh aap direct value pass karte ho.

// 2. Functional Update (Advanced aur Sabse Safe)
// Jab aapko purani value ke hisaab se nayi value nikalni ho, toh aap setState ke andar ek function pass karte ho.

// setCount(prevCount => prevCount + 1);


// 🔴 Level 3: Objects aur Arrays ki State (Sabse Bada Traps)
// 1. Problem kya hai? (The React Rule)
// React mein ek sunehri niyam (Golden Rule) hai:

// State mein aapko Object ya Array ko direct change (mutate) nahi karna hai. Aapko hamesha nayi copy banani hai.

// Kyun? Kyunki React change detect karne ke liye === (reference equality) check karta hai. Agar aap purane object mein hi change karoge, toh React bolega "Arey, toh yeh toh wahi purana object hai, isme kya naya hai? Main screen update nahi karunga."

// 2. Object State ko Update karna (Spreads Operator ...)
// Maan lo aapke paas ek User ki state hai:

// const[user,setUser] = useState({name : "Deepanshu", age : 20});

// wrong way
// user.name = "Rahul"

// ✅ Sahi Tarika (Nayi Copy Banana)
// Aapko pehle purane object ko copy karna hai (...user), phir usme nayi value daalni hai.

// setUser({...user , name : "Anuu"});

function ShowData() {
  const [user, setUser] = useState({ name: "Deepanshu", age: 20 });

  const Changename = () => {
    setUser({ ...user, name: "Rahul" });
  };
  return (
    <div>
      <p>name : {user.name}</p>
      <button onClick={Changename}>Change</button>
    </div>
  );
}

// 3. Array State ko Update karna (Push, Remove, Update)
// Maan lo aapke paas tasks ka ek array hai:

// const[task,setTask] = useState(["Task1","Task2"]);

// A. Naya Item Add karna (Push)
// task.push("Task3")  Wrong way

// setTask(...task, "Task3");

// B. Kisi Item ko Delete karna (Filter)
// Delete karne ke liye hum filter() use karte hain. Yeh ek naya array return karta hai.

// Task 1 ko delete karna hai
// filter unhi items ko rakhta hai jo condition satisfy karte hain

// setTask(task.filter(function (task) {
//   return task !== "Task1";
// }))

function DeleteItem() {

  const [tasks, setTask] = useState(["Task1", "Task2", "Task3"]);

  const DeleteI = (itemDelete) => {
    setTask(tasks.filter(tasks => tasks !== itemDelete))
  };

  return (
    <div>
      <h1>List</h1>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}
          <button onClick={()=> DeleteI(task)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}


// 🚀 Level 5: Lifting State Up (State ko Upar Uthana)
// 1. Problem kya hai? (The Problem)
// Maan lo aapke paas 2 components hain:

// InputBox (Jahan user apna naam type karta hai).

// Display (Jo us naam ko screen par dikhata hai).

// Abhi dono ke paas apni alag-alag state hai.

// 2. Solution: "Lifting State Up" (State ko Parent ke paas le jao)
// React mein data ka flow hamesha Top to Bottom (Parent se Child) hota hai. Dono bachhon ko same data chahiye, toh hum State ko unke Parent (App) ke paas le jaate hain.

// Ab Parent (App) ke paas state hogi, aur wo dono bachhon ko data aur update function dega.

function Inp({setName}){
  return(
    <input type="text" onChange={(event) => setName(event.target.value)}></input>
  );
}

function Display({name}){
  return <h1>Welcome {name}</h1>
}

export { Counter, ShowData, DeleteItem ,Inp,Display};
