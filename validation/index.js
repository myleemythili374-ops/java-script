function validateForm()
{
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var msg = document.getElementById("msg");

    if(name == "" || email == "")
    {
        msg.innerHTML = "Please fill all fields";
        return false;
    }

    msg.innerHTML = "Form submitted successfully";
    return true;
}