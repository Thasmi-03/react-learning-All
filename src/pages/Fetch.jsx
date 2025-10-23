import React, { useEffect, useState } from 'react'



function Fetch() {
     const [users,setUsers] = useState([])

    useEffect(() =>{
        fetchUsers();
    },[])

    const fetchUsers = async() => {
      const Response=  await fetch('https://jsonplaceholder.typicode.com/users');
      const userData = await Response.json();
      console.log(userData);
      setUsers(userData)
    };
    



  return (
    <>
    <div>
        { users.map((user )=>(

           <>
           <h1> {user.name}</h1>
           <h1> {user.email}</h1>
           <h1> {user.phone}</h1>


           </> 
        ))}
    </div>
    </>
  )
}
export default Fetch
