function checkAnswer() {
    const input = document.getElementById("answerInput").value.trim();
    const feedback = document.getElementById("feedbackBox");

    let reply = "";
    let correct = false;

    if (input.includes("سلوك") && input.includes("عدواني")) {
        reply = "✅ إجابة ممتازة!\nالتنمر فعلاً سلوك عدواني متكرر يهدف لإيذاء الآخرين.";
        correct = true;
    } else if (input.includes("إيذاء") || input.includes("ضعيف") || input.includes("نفسيًا")) {
        reply = "✅ إجابة قريبة جدًا!\nالتنمر هو سلوك عدواني متكرر بين طرف قوي وآخر ضعيف.";
        correct = true;
    } else {
        reply = "❌ حاول مرة أخرى.\nالتنمر هو سلوك عدواني يهدف لإيذاء شخص آخر نفسيًا أو جسديًا أو اجتماعيًا.";
    }

    feedback.textContent = reply;
    feedback.style.color = correct ? "green" : "red";
}

function goTohome5() {
    window.location.href = " home.html";


}