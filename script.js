document.addEventListener("DOMContentLoaded", () => {
    const enderecoSalvo = JSON.parse(localStorage.getItem('endereco'));
    if(enderecoSalvo) {
        document.getElementById('logradouro').value = enderecoSalvo.logradouro;
        document.getElementById('bairro').value = enderecoSalvo.bairro;
        document.getElementById('cidade').value = enderecoSalvo.cidade;
        document.getElementById('estado').value = enderecoSalvo.estado;

        const cepSalvo = localStorage.getItem('cep');
        if (cepSalvo) {
            document.getElementById('cep').value = cepSalvo;
        }
    }
});

//pegar evento ao sair do input
document.getElementById('cep').addEventListener("blur", (evento) => {

    //utilitario
    const atualizarId = (id, info) => document.getElementById(id).value = info;

    //pegar valor do cep
    const elemento = evento.target;
    let cepInformado = elemento.value.replace(/\D/g, ''); 

    //armazenar valor do cep
    localStorage.setItem("cep", cepInformado);

    //parar caso nao seja formato cep
    if(cepInformado.length !== 8) return;

    //promessa do fetch para nos enviar as requisicoes
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {
        if(!data.erro) {

            //atualizar interface
            atualizarId('cep', data.cep);
            atualizarId('logradouro', data.logradouro);
            atualizarId('bairro', data.bairro);
            atualizarId('cidade', data.localidade);
            atualizarId('estado', data.uf);

            //criando variavel para armazena-la
            const endereco = {
                logradouro: data.logradouro,
                bairro: data.bairro,
                cidade: data.localidade,
                estado: data.uf
            }

            //armazenar endereço no navegador local
            localStorage.setItem("endereco", JSON.stringify(endereco));
        } else {
            alert("CEP não encontrado");
        }
    })
    .catch(error => console.log("Erro ao buscar o CEP:", error));
});
