function welcom() {


    alert("  اهلاً 👋 اسمي يوسف أبوبكر رجب هذه الصفحه من تصميمي مصممه للتوعيه بأن التنمر و التحرش العنف سلوكيات عدوانيه  🚫❌  ")

}

function changeText() {
    document.getElementById("myTText").innerHTML = "🙅‍♂️🙎‍♀️ انا ضد التحرش و العنف والتنمر   ";

}

function goTohome() {
    window.location.href = "page2.html";


}

function goTohome1() {
    window.location.href = "التحرش.html";


}

function goTohome2() {
    window.location.href = " hg.html";


}

function changeText() {
    document.getElementById("myText").innerHTML = "👋 يوسف ابوبكر رجب   ";
}
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("loginForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (email !== "" && password !== "") {
                window.location.href = "home.html";
            } else {
                alert("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("loginForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (email !== "" && password !== "") {
                window.location.href = "home.html";
            } else {
                alert("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
            }
        });
    }
});

function toggleCopilot() {
    const window = document.getElementById("copilotWindow");
    window.style.display = window.style.display === "none" || window.style.display === "" ? "flex" : "none";
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBody = document.getElementById("chatBody");
    const message = input.value.trim();

    if (message !== "") {
        // عرض رسالة المستخدم
        const userMsg = document.createElement("div");
        userMsg.className = "user-message";
        userMsg.textContent = message;
        chatBody.appendChild(userMsg);

        // رد المساعد حسب الرسالة
        let botReply = "أنا هنا لمساعدتك! 😊";

        if (message === "ما هو التنمر" || message === "ما هو التنمر؟") {
            botReply = "ما هو التنمر ؟؟؟ 🤷‍♂️\nالتنمر هو سلوك عدواني ❌❌ متكرر يهدف إلى إيذاء شخص آخر نفسيًا 😶‍🌫️ أو جسديًا أو اجتماعيًا، وغالبًا ما يحدث بين طرف قوي وطرف ضعيف";
        } else if (message === "ما هو التحرش" || message === "ما هو التحرش؟") {
            botReply = "ما هو التحرش؟؟؟ 🚫\nالتحرش هو سلوك غير مرغوب فيه يتضمن مضايقة أو تهديد أو انتهاك خصوصية شخص ما، وغالبًا ما يكون ذا طابع جنسي أو نفسي";
        } else if (message === "ما هو العنف" || message === "ما هو العنف؟") {
            botReply = "ما هو العنف ؟؟؟ 😶‍🌫️\nالعنف هو استخدام القوة الجسدية 💪 أو النفسية لإيذاء الآخرين❌❌، وقد يكون فرديًا أو جماعيًا، ويشمل أفعالًا جسدية أو لفظية 🤬❌ أو نفسية";
        } else if (message === "احسنت") {
            botReply = "شكرًا 🙏";
        } else if (
            message === "من هو رئيس جامعة برج العرب التكنولوجية" ||
            message === "من هو رئيس جامعه برج العرب التكنلوجيه" ||
            message === "رئيس جامعة برج العرب"
        ) {
            botReply = "أ/الدكتور مُحمد مرسي الجهري";
        } else if (
            message === "من هو أ/الدكتور أسامه النحاس" ||
            message === "من هو الدكتور أسامه النحاس" ||
            message === "أسامه النحاس"
        ) {
            botReply = "هو رئيس قسم تكنولوجيا المعلومات في جامعة برج العرب التكنولوجية";
        }

        // عرض رد المساعد بكلمات متحركة
        const botMsg = document.createElement("div");
        botMsg.className = "bot-message";
        botMsg.textContent = botReply;
        chatBody.appendChild(botMsg);

        input.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}