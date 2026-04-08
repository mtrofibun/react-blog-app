import { useParams } from 'react-router-dom';
import { useState, useEffect} from 'react'
import CommentsSection from '../components/CommentsSection';


function IndividualPostPage(){
    const {postId} = useParams();
    const [Posts,setPosts] = useState({});
    const [Info,SetInfo] = useState({});
    useEffect(() => {
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(response => response.json())
        .then(data => setPosts(data))
        .catch(error => console.error('Error fetching posts:', error));
    }, []);
    useEffect(() => {
      fetch(`https://jsonplaceholder.typicode.com/users/${postId}`)
        .then(response => response.json())
        .then(data => SetInfo(data))
        .catch(error => console.error('Error fetching posts:', error));
    }, []);
    return(
    <>
<div key = {Posts.id} className = "blogs">
            <h2>{Posts.title}</h2>
            <p>{Posts.content}</p>
            <p>Name : {Info.name}</p>
            <p>Email : {Info.email}</p>
        </div>
    <div className = "comments">
        <CommentsSection></CommentsSection>
    </div>
    </>
    
    )
}

export default IndividualPostPage;