document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // يمنع الإرسال التقليدي

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email && password) {
        window.location.href = "home.html"; // تأكد إن اسم الصفحة صح
    } else {
        alert("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
    }
});