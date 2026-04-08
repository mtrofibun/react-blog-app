import { Link } from 'react-router-dom'
import { useState, useEffect} from 'react'
function BlogPostPage(){
const [Posts,setPosts] = useState([]);
useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => setPosts(data))
    .catch(error => console.error('Error fetching posts:', error));
}, []);
 return (
 <>
 <div>
    {Posts.map((Posts)=>(
        <div key = {Posts.id} className = "blogs">
            <h2>{Posts.title}</h2>
            <p>{Posts.content}</p>
            <Link to ={`/post/${Posts.id}`}>Read more</Link>
        </div>
    ))}
 </div>
 </>
 )

}

export default BlogPostPage;