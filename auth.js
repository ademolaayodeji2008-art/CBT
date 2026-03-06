const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        
        let users = JSON.parse(localStorage.getItem('neu_users')) || [];
        if (users.some(user => user.email === email)) {
            alert("Email is already registered!"); return;
        }
        
        users.push({ name, email, password });
        localStorage.setItem('neu_users', JSON.stringify(users));
        alert("Account created successfully! Please log in.");
        window.location.href = 'login.html';
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorMsg = document.getElementById('error-msg');
        
        let users = JSON.parse(localStorage.getItem('neu_users')) || [];
        const validUser = users.find(u => u.email === email && u.password === password);
        
        if (validUser) {
            localStorage.setItem('neu_active_user', validUser.name);
            window.location.href = 'dashboard.html';
        } else {
            errorMsg.innerText = "Invalid email or password!";
            errorMsg.style.display = "block";
        }
    });
}