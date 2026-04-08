import { Link } from "react-router-dom"
function Header(){
return (
    <div id ="background">
        <h2 id = "blog">My Blog</h2>
        <ul id = "header">
            <Link to ={`/`} id = "white">Home</Link>
            <Link to = {`/about`} id = "white">About</Link>
            <Link to = {`/contact`} id = "white">Contact</Link>
        </ul>
    </div>
)
}

export default Header;