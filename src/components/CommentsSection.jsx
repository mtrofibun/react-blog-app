import React, { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
function CommentsSection() {
const {postId} = useParams();
const [newComment, setNewComment] = useState({
  name: '',
  body: ''
});
  
  const [comments, setComments] = useState([]);
  useEffect(() => {
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
        .then(response => response.json())
        .then(data => setComments(data))
        .catch(error => console.error('Error fetching posts:', error));
    }, []); 
  const addComment = () => {
    setComments([...comments, newComment]);
     setNewComment({name: '', body: ''});
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`,{
      method : 'POST',
      headers:{
        'Content-Type': 'application/json; charset=UTF-8'
      },
      body: JSON.stringify(newComment)
    }).then(data => {
    console.log('Success:', data); 
    })
    .catch(error => {
    console.error('Error:', error); 
    });
   
  };

  return (
    <div class = "blogs">
      <label for = "name">Name: </label>
      <input
        type="text"
        id="name"
        value={newComment.user} required
        onChange={(e) => setNewComment({...newComment, name: e.target.value})}
      />
      <br></br>
      <label for = "comment">Comment: </label>
      <input
        type="text"
        id="comment"
        value={newComment.comment} required
        onChange={(e) => setNewComment({...newComment, body: e.target.value})}
      />
      <br></br>
      <hr></hr>
      <button type="button" onClick={addComment}>Submit</button>
    
      <div>
        <h3>Comments:</h3>
        <div className = "comments">
        {comments.length === 0 ? (<p>No Comments yet</p>) : 
        (<div>{comments.map((comment, index) => (
          <p key={index}>{comment.name} : {comment.body}</p>
        ))}</div>)}
        
        </div>
      </div>
    </div>
  );
}

export default CommentsSection;