 
document.addEventListener("DOMContentLoaded", function () {

    var registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var username = document.getElementById("username").value.trim();
            var email = document.getElementById("email").value.trim();
            var password = document.getElementById("password").value.trim();

            if (!username || !email || !password) {
                alert("Please fill all fields");
                return;
            }

            var user = { username,
                 email, 
                 password };

            localStorage.setItem("user", JSON.stringify(user));

            window.location.href = "login.html";
        });
    }

    var loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var email = document.getElementById("loginEmail").value.trim();
            var password = document.getElementById("loginPassword").value.trim();

            var storedUser = JSON.parse(localStorage.getItem("user"));

            if (!storedUser) {
                alert("No account registered");
                return;
            }

            if (email === storedUser.email && password === storedUser.password) {
                localStorage.setItem("loggedUser", storedUser.username);
                window.location.href = "home.html";
            } else {
                alert("Wrong email or password");
            }
        });
    }

    var welcome = document.getElementById("welcome");
    if (welcome) {
        var name = localStorage.getItem("loggedUser");
        welcome.textContent = "Welcome, " + name  ;
    }
    
    var recipesContainer = document.getElementById("recipes");


});

  
function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "logoin.html";
}
