// 🟢 Form Level 1: Controlled Component (Single Input)

// Maan lo aapke paas ek Diary (Input box) hai. Aap usme kuch likhte ho, par us Diary ki ek copy (State) kisi aur ke paas nahi jaati. Jab aap form submit karte ho, toh aapko pata nahi hota ki Diary mein kya likha hai. Aapko jaakar Diary padhni padti hai (document.getElementById).

// React kehta hai: "Bhai, aisa mat karo. Jab bhi koi Diary (Input) mein kuch likhe, uski ek copy (State) mere paas rakh do."

// 2. Solution: Controlled Component
// Yahan hum Input box ko State se jod dete hain. Input box ab apni marzi se kuch nahi dikhayega, jo State mein hoga wahi dikhayega.


// code here

import { useState } from "react";

function SingleInp(){

  const [name,Setname] = useState("");

  return(
    <div>
      <input type="text" value={name} onChange={(e)=>Setname(e.target.value) }/>
      <p>You type : {name}</p>
    </div>
  );

}

// 🟡 Level 2: Multiple Inputs (Ek State Object se)
// 1. Problem kya hai? (Why Object State?)
// Agar aap Level 1 wala tarika use karo, toh aapko har input ke liye alag useState banani padegi:

function MultipleInp(){

  const [formData,setForm] = useState({name : "",email: ""});

  const HandleChange = (e)=>{
    const {name,value} = e.target;

    setForm({
      ...formData,
      [name] : value
    });
  }

  return(
    <div>
      <input type="text" name="name" value={formData.name} onChange={HandleChange}/>
      <input type="email" name="email" value={formData.value} onChange={HandleChange}/>
      <p>You type name : {formData.name}</p>
      <br />
      <p>You type email : {formData.email}</p>
    </div>


  )
}


// 🟠 Level 3: Form Submit aur Validation

// 1. Problem: Button dabate hi page refresh ho jata hai
// Normal HTML mein jab aap form submit karte ho (Submit button dabate ho), toh browser default roop se page ko refresh kar deta hai.

// React mein humein page refresh nahi chahiye (warna saara data gayab ho jayega aur app slow lagega). Isliye hum ek special function use karte hain: e.preventDefault().

const handleSubmit = (e) =>{
  e.preventDefault();
  console.log("Form submit");
}


// 2. Validation (Check karna ki data sahi hai ya nahi)
// Form submit karne se pehle humein check karna chahiye ki user ne sahi data daala hai ya nahi. Jaise:

// Naam khaali toh nahi hai?

// Email mein @ hai ya nahi?

// Password 6 letter se bada hai ya nahi?

// Agar data galat hai, toh hum alert dikha sakte hain ya error message screen par dikha sakte hain.


export{SingleInp,MultipleInp};
