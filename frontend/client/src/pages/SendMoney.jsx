import { useState } from "react";

function SendMoney(){

const [receiverId,setReceiverId] = useState("");
const [amount,setAmount] = useState("");

const sendMoney = async ()=>{

const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/account/transfer",{

method:"POST",

headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},

body:JSON.stringify({
receiverId,
amount
})

});

const data = await res.json();

alert(data.message);

};

return(

<div>

<h2>Send Money</h2>

<input
placeholder="Receiver ID"
onChange={(e)=>setReceiverId(e.target.value)}
/>

<input
placeholder="Amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button onClick={sendMoney}>
Send
</button>

</div>

);

}

export default SendMoney;