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
    <table border={1} cellPadding={0} cellSpacing={0}>
        <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>WEBSITE</th>
            </tr>
        </thead>
    
<tbody>
        { users.map((user )=>(
            
<tr key={user.id}>
    <td>{user.id}</td>
    <td>{user.name}</td>
    <td>{user.email}</td>
    <td>{user.phone}</td>
    <td>{user.website}</td>
</tr>

        ))}

</tbody>
           
    
    </table>
    
  )
}
export default Fetch
