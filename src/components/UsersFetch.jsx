
//FETCH API


import { useState, useEffect } from "react";



function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const URL = "https://jsonplaceholder.typicode.com/users";
  useEffect(() => {
    async function getUsers() {
        try {
            const res=await fetch(URL);
            if(!res.ok){
                throw new Error("Something went wrong");
            }
            setUsers(await res.json());
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }
    getUsers();
  
  }, []);
    
    if (loading) {
        return <h2>Loading...</h2>;
    }
    if (error) {
        return <h2>Error: {error}</h2>;
    }

  return users.map(user => (

    <div key={user.id} className="card">
        

      <h3>{user.name}</h3>

      <p>{user.email}</p>

    </div>

  ));

}

export default Users;