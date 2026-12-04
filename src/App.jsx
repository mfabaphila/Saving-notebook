import { useState, useEffect} from "react";
import "./index.css";
import Login from "./login"

export default function App(){
  const[purpose, setPurpose]=useState("")
  const[month, setMonth]=useState("")
  const [date, setDate] = useState("");
const [amount, setAmount] = useState("");
const[source, setSource] =useState("")
const[exchange, setExchange] =useState("")
const[isLoggedIn, setIsLoggedIn]=useState(false)
const [amounts, setAmounts]=useState(
  JSON.parse(localStorage.getItem("amounts"))||[]
)


const AddAmount=()=>{
  if(amount===""){
  return
}
const newAmount={
  source:source,
  date:date,
  purpose:purpose,
  amount:amount, 

}
const updatedAmount =[...amounts, newAmount]
setAmounts(updatedAmount)
localStorage.setItem("amounts", JSON.stringify(updatedAmount))
}

const remove =(index)=>{
const updatedList = amounts.filter((item,i)=> i !==index)
setAmounts(updatedList)
localStorage.setItem("amount", JSON.stringify(updatedList))
}

useEffect(()=>{
  fetch("https://open.er-api.com/v6/latest/USD")
  .then((results)=>results.json())
  .then((data)=>{
    setExchange(data.rates.ZAR.toFixed(2))
  
  })
},
[])

if(!isLoggedIn){
  return<Login setIsLoggedIn ={setIsLoggedIn}/>
}
  return(

  <>
    <h1 style={{color:"wheat"}}>Save and Record </h1>git
    <p style={{color:"salmon", fontSize:"larger"}}> R1 = {exchange} USD</p>
    <div className="box">
  <fieldset div className="forms">
    <legend>Any Amount takes you closer to your goal</legend>
  
    <form onSubmit={AddAmount}>

<label>
  <abbr title="Where did you get the money you are saving?">Source</abbr>
</label>

<select  id="source" value={source} onChange= {(e)=>setSource(e.target.value)} required>
  <option value="" disabled selected>Select Source of Amount</option>
  <option value="Salary">Salary</option>
  <option value="Rent">Rent</option>
<option value="Freelance">Freelance</option>
<option value="Investment">Investment</option>
<option value="Gift">Gift</option>
</select>

<label>Date</label>
<input 
type="date"
value={date}

placeholder="Select a date"
onChange={(event)=>setDate(event.target.value)} required
/>

<label>Purpose</label>
<input 
type="text"
value={purpose}
placeholder="Why you saving this money?"
onChange={(event)=>setPurpose(event.target.value)} required
/>
<label>
  <abbr title="How much are you saving?">Amount</abbr>
</label>
<input 
type="number"
value={amount}
placeholder="R"
onChange={(event)=>setAmount(event.target.value)} required
/>
<button>Add Amount</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>SOURCE</th>
          <th>DATE</th>
               <th>PURPOSE</th>
                    <th>AMOUNT</th>  
                    <th>ACTION</th>
                   
        </tr>
      </thead>
      <tbody>
{amounts.map((item,index)=>(
  <tr key ={index}>
        <td>{item.source}</td>
     <td>{item.date}</td>
      <td>{item.purpose}</td>
       <td>{item.amount}</td>
       <th>
        <abbr title="Delete permanently?">

       
       <button id="delBtn" onClick={()=>remove(index)}>Del</button>
        </abbr>
       </th>
  </tr>
)
)
}
 
  
      </tbody>
    </table>
    
  </fieldset>
   </div>
  </>

  )

}
