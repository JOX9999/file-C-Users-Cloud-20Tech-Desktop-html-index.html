function changeText() {
    document.getElementById("myText").innerHTML = "    👋 مع تحياتي يوسف ابوبكر رجب   ";
}
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // منع الإرسال التلقائي

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // تحقق بسيط (ممكن تطوره لاحقًا)
        if (email !== "" && password !== "") {
            // لو البيانات مش فاضية، انقل المستخدم إلى الصفحة التالية
            window.location.href = "home1.html";
        } else {
            alert("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
        }
    });
});