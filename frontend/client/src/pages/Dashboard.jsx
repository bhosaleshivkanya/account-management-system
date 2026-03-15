import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard(){

const [balance,setBalance] = useState(0);
const navigate = useNavigate();

useEffect(()=>{

const fetchBalance = async ()=>{

const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/account/balance",{

headers:{
Authorization:`Bearer ${token}`
}

});

const data = await res.json();

setBalance(data.balance);

};

fetchBalance();

},[]);

return(

<div>

<h2>Dashboard</h2>

<h3>Balance: ₹{balance}</h3>

<button onClick={()=>navigate("/send")}>
Send Money
</button>

<button onClick={()=>navigate("/statement")}>
Account Statement
</button>

</div>

);

}

export default Dashboard;