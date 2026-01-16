const botao = document.getElementById("botao");

botao.addEventListener("click", function () {
  const nome = document.getElementById("entrada").value;

  if (nome === "") {
    alert("Por favor, digite seu nome");
    return;
  }

  const mensagem = `Oi, meu nome é ${nome} e gostaria de ver o cardápio.`;

  const telefone = "5548988509014"; // número com DDI + DDD (sem espaços)

  const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");
});
