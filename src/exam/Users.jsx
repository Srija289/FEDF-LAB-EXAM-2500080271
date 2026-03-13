import { useEffect,useState } from "react";

function Users(){

const [users,setUsers] = useState([]);

useEffect(()=>{

const data = JSON.parse(localStorage.getItem("departments")) || [];

setUsers(data);

},[]);

return(

<div className="container">

<h2>Department List</h2>

<table border="1">

<thead>

<tr>
<th>Dept ID</th>
<th>Department</th>
<th>HOD</th>
<th>Email</th>
<th>Phone</th>
<th>Location</th>
<th>Faculty</th>
</tr>

</thead>

<tbody>

{users.map((u,index)=>(
<tr key={index}>

<td>{u.deptId}</td>
<td>{u.deptName}</td>
<td>{u.hod}</td>
<td>{u.email}</td>
<td>{u.phone}</td>
<td>{u.location}</td>
<td>{u.faculty}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}

export default Users