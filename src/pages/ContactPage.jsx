function ContactPage(){


    return(
    <>
    <div id = "contact">
    <label for = "name">Name</label>
    <input for = "name" required type = "text"></input>
    <br></br>
    <label for = "email" required type = "text">Email</label>
    <input for ="email"></input>
    <br></br>
    <label for = "message" required type = "text">Message:</label>
    <input for ="message"></input>
    <br></br><br></br>
    <button>Submit</button>
    </div>
    </>
    )
}

export default ContactPage;