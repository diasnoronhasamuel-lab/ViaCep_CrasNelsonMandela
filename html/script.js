async function buscarCEP() {
    const cepInput = document.getElementById('cep').value.replace(/\D/g, '');
    const mensagem = document.getElementById('mensagem');
    const resultado = document.getElementById('resultado');
    const mapaContainer = document.getElementById('mapa-container');
    const mapaIframe = document.getElementById('mapa');

    if (cepInput.length !== 8) {
        mostrarErro("Digite um CEP válido com 8 números.");
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepInput}/json/`);
        const data = await response.json();

        if (data.erro) {
            mostrarErro("CEP não encontrado.");
            resultado.style.display = 'none';
            mapaContainer.style.display = 'none';
        } else {
            // Preenche os dados
            document.getElementById('rua').innerText = data.logradouro || "Não informado";
            document.getElementById('bairro').innerText = data.bairro || "Não informado";
            document.getElementById('cidade').innerText = data.localidade;
            document.getElementById('estado').innerText = data.uf;

            // Mostra o resultado
            resultado.style.display = 'block';
            mensagem.style.display = 'none';

            // Atualiza e mostra o Mapa
            const endereco = `${data.logradouro}, ${data.localidade}, ${data.uf}`;
            mapaIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(endereco)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
            mapaContainer.style.display = 'block';
        }
    } catch (error) {
        mostrarErro("Erro ao buscar dados. Tente novamente.");
    }
}

function mostrarErro(texto) {
    const mensagem = document.getElementById('mensagem');
    mensagem.innerText = texto;
    mensagem.style.display = 'block';
    setTimeout(() => {
        mensagem.style.display = 'none';
    }, 3000);
}