onst form = document.getElementById("feedbackForm"); 
const username = document.getElementById("username"); 
const email = document.getElementById("email"); 
const topic = document.getElementById("topic"); 
const message = document.getElementById("message"); 
const agreement = document.getElementById("agreement"); 
const result = document.getElementById("result");
message.addEventListener("input", function() {
    let length = message.value.length;

    charCount.textContent = length;

    if (length < 20) {
        messageError.textContent = "Минимум 20 символов!";
    } else {
        messageError.textContent = "";
    }
});


form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (message.value.trim().length < 20) {
        messageError.textContent = "Введите минимум 20 символов!";
        return;
    }
form.addEventListener("submit", function(event) { 
event.preventDefault(); 
const isNameValid = validateName(); 
const isEmailValid = validateEmail(); 
const isTopicValid = validateTopic(); 
const isMessageValid = validateMessage(); 
const isAgreementValid = validateAgreement(); 
const isFormValid = 
            isNameValid && 
            isEmailValid && 
            isTopicValid && 
            isMessageValid && 
            isAgreementValid; 
        if (isFormValid) { 
console.log("Все данные корректны!"); 
    onst form = document.getElementById("feedbackForm"); 
const username = document.getElementById("username"); 
const email = document.getElementById("email"); 
const topic = document.getElementById("topic"); 
const message = document.getElementById("message"); 
const agreement = document.getElementById("agreement"); 
const result = document.getElementById("result");} else { 
console.log("Форма содержит ошибки!"); 
} 
}); 
});
