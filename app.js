
function showLogin() {
    document.getElementById("loginSection").style.display = "block";
    document.getElementById("createSection").style.display = "none";

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("createTab").classList.remove("active");
}

function showCreate() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("createSection").style.display = "block";

    document.getElementById("createTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}

function createPassword() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("newPassword").value;
    let dob = document.getElementById("dob").value;
    if (username === "" || password === "" || dob === "") {
        document.getElementById("createMessage").innerText = "Please fill all fields";
    } else {
    
        let userData = {
            username: username,
            password: password,
            dob: dob
        };

        localStorage.setItem("user", JSON.stringify(userData));

        document.getElementById("createMessage").innerText = "✅ Password created successfully!";
        document.getElementById("username").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("dob").value = "";
    }
}



function login() {
    let cnic = document.getElementById("cnic").value;
    let password = document.getElementById("password").value;

    let storedData = localStorage.getItem("user");

    if (storedData === null) {
        document.getElementById("message").innerText = "No account found. Please create password first.";
    } else {
        let user = JSON.parse(storedData);

        if (cnic === user.username && password === user.password) {
            document.getElementById("message").innerText = "✅ Login Successful!";
            
            document.getElementById("cnic").value = "";
            document.getElementById("password").value = "";
        } else {
            document.getElementById("message").innerText = "❌ Incorrect CNIC or Password";
        }
    }
}
function login() {
    let cnic = document.getElementById("cnic").value;
    let password = document.getElementById("password").value;

    let storedData = localStorage.getItem("user");

    if (storedData === null) {
        document.getElementById("message").innerText = "No account found. Please create password first.";
    } else {
        let user = JSON.parse(storedData);

        // ✅ Match credentials
        if (cnic === user.username && password === user.password) {
            document.getElementById("message").innerText = "✅ Login Successful!";
            window.location.href = "loginpage.html";

        } else {
            document.getElementById("message").innerText = "❌ Incorrect CNIC or Password";
        }
    }
}