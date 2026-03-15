import { useEffect,useState } from "react";

function Statement(){

const [transactions,setTransactions] = useState([]);

useEffect(()=>{

const fetchStatement = async ()=>{

const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/account/statement",{

headers:{
Authorization:`Bearer ${token}`
}

});

const data = await res.json();

setTransactions(data);

};

fetchStatement();

},[]);

return(

<div>

<h2>Account Statement</h2>

<table border="1">

<thead>

<tr>

<th>Date</th>
<th>Type</th>
<th>Amount</th>
<th>From</th>
<th>To</th>

</tr>

</thead>

<tbody>

{transactions.map((t)=>{

return(

<tr key={t.id}>

<td>{t.created_at}</td>

<td style={{color:t.transaction_type==="credit"?"green":"red"}}>
{t.transaction_type}
</td>

<td>{t.amount}</td>

<td>{t.sender_id}</td>

<td>{t.receiver_id}</td>

</tr>

);

})}

</tbody>

</table>

</div>

);

}

export default Statement;