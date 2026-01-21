
function sendMail() {

    var templateParams = {
        from_name: document.querySelector('.fname').value + " " + document.querySelector('.lname').value,

        to_name: document.querySelector('.assunto').value + " | " + document.querySelector('.text-select').textContent,

        message: document.querySelector('.message').value,

        email: document.querySelector('.email').value,

        my_html: document.querySelector('.empresa').value,
    };

    emailjs.send('service_55ubnag', 'template_hxlb4l8', templateParams)
        .then(function () {
            openCustomModal();
        }, function () {
            erroMSM();
        });

}
function reset() {

    document.querySelector('.fname').value = "";
    document.querySelector('.lname').value = "";
    document.querySelector('.assunto').value = "";
    document.querySelector('.text-select').textContent = "País*";
    document.querySelector('.message').value = ""
    document.querySelector('.email').value = "";
    document.querySelector('.empresa').value = "";
}
function delayedFunction() {
    // Adiciona um atraso de 5 segundos (5000 milissegundos)
    setTimeout(function () {
        // Código da função que será executado após o atraso
        reset();
    }, 5000);
}
function openCustomModal() {
    var customModal = document.getElementById('customModal');
    customModal.style.display = 'flex';
}
function erroEmail() {
    var customModal = document.getElementById('customModal');
    var modalMSM = document.getElementById("message-modal")
    modalMSM.style.color = "red"
    modalMSM.innerHTML = "Erro ao enviar a mensagem,</br> verifica o seu e-mail ou se preencheu todos os campos correctamente"
    modalMSM.style.border = "none"
    modalMSM.style.borderRadius = "0"
    document.getElementById("custom-down").style.color = "orange"
    document.getElementById("custom-down").innerHTML = "Se o erro permanecer actualize o site!"
    customModal.style.display = 'flex';
}
function closeCustomModal() {
    var customModal = document.getElementById('customModal');
    customModal.style.display = 'none';
}
function validateEmail() {
    // Obtém o valor do campo de email
    var emailInput = document.querySelector('.email')
    var email = emailInput.value;

    // Expressão regular para validar um endereço de email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Testa a validação usando a expressão regular
    if (emailRegex.test(email)) {
        return true
    } else {
        return false
    }
}
function Enviar() {
    var fname = document.querySelector('.fname').value
    var lname = document.querySelector('.lname').value
    var assunto = document.querySelector('.assunto').value
    var text = document.querySelector('.text-select').textContent
    var message = document.querySelector('.message').value
    var email = document.querySelector('.email').value

    var valor = validateEmail();

    if (valor === false || fname == "" || text == "País*" || lname == "" || assunto == "" || message == "" || email == "") {
        erroEmail();
    }

    else {
        sendMail();
        delayedFunction();
    }

}

