
//AXIOS



import { useState, useEffect } from "react";
import axios from "axios";


function Users({ searchTerm = "" }) {

  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const URL_user = "https://jsonplaceholder.typicode.com/users";
  const URL_post = "https://jsonplaceholder.typicode.com/posts";
  const URL_comment = "https://jsonplaceholder.typicode.com/comments";
 


  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(normalizedSearch) ||
    user.email.toLowerCase().includes(normalizedSearch)
  );
  
  
  useEffect(() => {
    async function getData() {
        try {
          const [res, res_post, res_comment] = await Promise.all([
            axios.get(URL_user),
            axios.get(URL_post),
            axios.get(URL_comment)
          ]);
            // const res=await axios.get(URL_user);
            // const res_post=await axios.get(URL_post);
            // const res_comment=await axios.get(URL_comment);
            setUsers(res.data);
            setPosts(res_post.data);
            setComments(res_comment.data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }

    }
    getData();
  
  }, []);
    
    if (loading) {
        return <h2>Loading...</h2>;
    }
    if (error) {
        return <h2>Error: {error}</h2>;
      
    }
    

  if (filteredUsers.length === 0) {
    return <h2>Aucun utilisateur trouve</h2>;
  }

  return filteredUsers.map(user => (

    <div key={user.id} className="card">
        

      <h3>{user.name}</h3>

      <p>{user.email}</p>
      <h4>Posts:</h4>
      <ul>
        {posts
          .filter(post => post.userId === user.id)
          .map(post => (
            <li key={post.id}>{post.title}</li>
          ))}
      </ul>

      <h4>Comments:</h4>
      <ul>
        {comments
        .filter(comment => comment.postId === posts.find(post => post.userId === user.id)?.id)
        .map(comment => (
          <li key={comment.id}>{comment.body}</li>
        ))}
      </ul>

    </div>

  ));

}

export default Users;