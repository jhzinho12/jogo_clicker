let score = 0;

const btn = document.getElementById('clickButton').addEventListener('click', function() {
    score ++ 
    document.getElementById("score").textContent = "Score:" + score;

    if ([10].includes(score)) {
    mostrarmensagem("Parabéns, você alcançou 10");

     
    }
    else if ([20].includes(score)){
        mostrarmensagem("se ainda acha que vai ganhar cafe, para vc ja alcançou 20");
    };


    if ([30].includes(score)){
        mostrarmensagem("mano para vc n vai ganhar um cafe,para vc ja alcançou 30");
    }
    
if ([40].includes(score)){
        mostrarmensagem("vc e burro ou desempregado,para vc ja alcançou 40");
    }
if ([50].includes(score)){
        mostrarmensagem("desisto continua vai,vc ja alcançou 50,oba que legal");
    }

});

function mostrarmensagem(texto) {
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = texto;
    mensagem.style.display = "block";
    
    setTimeout(() => {
        mensagem.style.display = "none";
    }, 3000);
}