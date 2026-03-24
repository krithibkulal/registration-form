
function validateEmail(email) {
    return email.includes("@") && email.includes(".");
}

function validatePhone(phone) {
    return phone.length === 10 && !isNaN(phone);
}


let form = document.getElementById("registerForm");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let phone = document.getElementById("phone").value;
        let file = document.getElementById("photo").files[0];

        if (!validateEmail(email)) {
            alert("Enter valid email!");
            return;
        }

        if (!validatePhone(phone)) {
            alert("Phone must be 10 digits!");
            return;
        }

        if (!file) {
            alert("Upload image!");
            return;
        }

        let reader = new FileReader();

        reader.onload = function() {

            let user = {
                name: name,
                email: email,
                phone: phone,
                image: reader.result
            };

            localStorage.setItem("user", JSON.stringify(user));

            window.location.href = "profile.html";
        };

        reader.readAsDataURL(file);
    });
}

// -------- PROFILE PAGE --------
let user = JSON.parse(localStorage.getItem("user"));

if (user && document.getElementById("img")) {

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("phone").value = user.phone;
    document.getElementById("img").src = user.image;
}


function edit() {
    document.getElementById("name").disabled = false;
    document.getElementById("email").disabled = false;
    document.getElementById("phone").disabled = false;

    document.getElementById("photoLabel").style.display="block";
    document.getElementById("newPhoto").style.display="block";
}


function save() {

    let user = JSON.parse(localStorage.getItem("user"));

    user.name = document.getElementById("name").value;
    user.email = document.getElementById("email").value;
    user.phone = document.getElementById("phone").value;

    let file = document.getElementById("newPhoto").files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function() {
            user.image = reader.result;
            localStorage.setItem("user", JSON.stringify(user));
            alert("Saved!");
            location.reload();
        };

        reader.readAsDataURL(file);
    } else {
        localStorage.setItem("user", JSON.stringify(user));
        alert("Saved!");
        location.reload();
    }
}