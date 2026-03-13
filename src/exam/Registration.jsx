import { useState } from "react";

function Registration(){

const [form,setForm] = useState({
deptId:"",
deptName:"",
hod:"",
email:"",
phone:"",
location:"",
faculty:""
});

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const handleSubmit=(e)=>{

e.preventDefault();

let data = JSON.parse(localStorage.getItem("departments")) || [];

data.push(form);

localStorage.setItem("departments",JSON.stringify(data));

alert("Department Registered");

setForm({
deptId:"",
deptName:"",
hod:"",
email:"",
phone:"",
location:"",
faculty:""
});
};

return(

<div className="container">

<h2>Department Registration</h2>

<form onSubmit={handleSubmit} className="form">

<input name="deptId" placeholder="Department ID" value={form.deptId} onChange={handleChange}/>

<input name="deptName" placeholder="Department Name" value={form.deptName} onChange={handleChange}/>

<input name="hod" placeholder="HOD Name" value={form.hod} onChange={handleChange}/>

<input name="email" placeholder="Email" value={form.email} onChange={handleChange}/>

<input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange}/>

<input name="location" placeholder="Location" value={form.location} onChange={handleChange}/>

<input name="faculty" placeholder="Number of Faculty" value={form.faculty} onChange={handleChange}/>

<button type="submit">Register</button>

</form>

</div>

)

}

export default Registration