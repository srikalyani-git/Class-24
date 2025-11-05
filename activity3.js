function validate() {
    var email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const msgBox = document.getElementById("message");
    let message = " ";
    if (email === "")
    {
        message = "Enter an Email";
    }

    else if (password === "")
    {
        message = "Password must be atleast 8 characters long";
    }

    else if (age === "")
    {
        message = "Age must be inbetween 12 and 50 years old";
    }

    else
    {
        message = "Login completed!";
        msgBox.style.color = "green";
    }
    msgBox.innerText = message;
}