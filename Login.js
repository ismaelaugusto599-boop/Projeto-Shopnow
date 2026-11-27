function mostrar(){
  var inputpass = document.getElementById('senha')
  var show = document.getElementById('olho')
  
  if(inputpass.type === 'password'){
    inputpass.setAttribute('type','text')
    show.classList.replace('bi-eye','bi-eye-slash')
  }else{
    inputpass.setAttribute('type','password')
    show.classList.replace('bi-eye-slash','bi-eye')
  }
}
const campo1 = document.getElementById('email');
const campo2 = document.getElementById('senha');
const btnEnviar = document.getElementById('enviar');

function verificarCampos() {
  if (campo1.value.trim() !== '' && campo2.value.trim() !== '') {
    btnEnviar.disabled = false;
  } else {
    btnEnviar.disabled = true;
  }
}
campo1.addEventListener('input', verificarCampos);
campo2.addEventListener('input', verificarCampos);

function loginCompleto(){
  localStorage.setItem("logado", "true")

  window.location.href = "index.html";
  window.location.href = "produto1.html";

}