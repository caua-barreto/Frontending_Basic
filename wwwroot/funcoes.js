function Botao_Contagem() {
    const botao = document.querySelector("#botao");
    let contador = 0;

    botao.addEventListener("click", () => {
        contador++;
        botao.textContent = `Cliques: ${contador}`;
        console.log(`Quantidade de cliques: ${contador}`);
    });
}

Botao_Contagem();
              
          