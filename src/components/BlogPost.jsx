function BlogPost(props){
    return (
        <div id = "blogpost">
            <p>{props.title}</p>
            <p>{props.content}</p>
            <p>{props.author}</p>
            <p>{props.date}</p>
        </div>
    );
}

export default BlogPost;