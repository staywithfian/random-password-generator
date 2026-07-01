const generatePassword = () =>{

    const len = document.getElementById("length").value;

    let password = "";

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+";

    for (let i = 0; i < len; i++) {

    const randomIndex = Math.floor(Math.random() * characters.length);
    const randomChar = characters[randomIndex];
    password += randomChar;
    

    // password += characters.charAt(Math.floor(Math.random() * characters.length));

    }

    document.getElementById("password").innerText = password;

}