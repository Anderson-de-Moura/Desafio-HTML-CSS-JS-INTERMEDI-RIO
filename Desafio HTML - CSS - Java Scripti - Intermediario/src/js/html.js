document.getElementById("formContato").addEventListener("submit", function(event) {
  event.preventDefault(); // impede envio se tiver erro

  const campos = [
    { id: "nome", msg: "Campo obrigatório" },
    { id: "email", msg: "Campo obrigatório" },
    { id: "telefone", msg: "Campo obrigatório" },
    { id: "mensagem", msg: "Campo obrigatório" }
  ];

  let valido = true;

  campos.forEach(campo => {
    const input = document.getElementById(campo.id);
    const container = input.parentElement;
    const small = container.querySelector("small");

    if (input.value.trim() === "") {
      container.classList.add("erro");
      small.textContent = campo.msg;
      valido = false;
    } else {
      container.classList.remove("erro");
      small.textContent = "";
    }
  });

  if (valido) {
    alert("Formulário enviado com sucesso!");
    document.getElementById("formContato").reset();
  }
});
