let botao = document.querySelector(".botao-gerar");
let endereco = "https://api.groq.com/openai/v1/chat/completions";

async function gerarCodigo() {
    let textUser = document.querySelector(".caixa-texto").value;
    let resultCode = document.querySelector(".resultado-codigo");

    if (!textUser) return alert("Digite algo antes!");

    botao.innerText = "Gerando...";
    botao.disabled = true;

    try {
        let resposta = await fetch(endereco, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Corrigido: Removido o "_" e ajustada a string
                "Authorization": "" // pegue seu codigo no site do API KEYS e coloque aqui git push -u origin maingit push -u origin main
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: "Você é um gerador de código HTML e CSS. Responda APENAS com o código puro. Não use markdown (```). Comece com <style> e depois o conteúdo HTML."
                    },
                    {
                        role: "user",
                        content: textUser
                    }
                ]
            })
        });

        let dados = await resposta.json();
        
        if (dados.error) {
            console.error("Erro da API:", dados.error);
            alert("Erro na API: " + dados.error.message);
            return;
        }

        let resultado = dados.choices[0].message.content;

        let blocoCodigo = document.querySelector(".bloco-codigo");
blocoCodigo.innerText = resultado;




        // Se você tiver um elemento de texto para mostrar o código, use:
        // document.querySelector(".bloco-codigo").innerText = resultado;
        
        // Se resultCode for um <iframe>
        resultCode.srcdoc = resultado;

    } catch (erro) {
        console.error("Erro ao buscar a IA:", erro);
        alert("Erro de conexão. Verifique o console.");
    } finally {
        botao.innerText = "gerar";
        botao.disabled = false;
    }
}

botao.addEventListener("click", gerarCodigo);