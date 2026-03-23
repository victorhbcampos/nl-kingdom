// Função para povoar a tabela
function popularTabela1() {
    // Guarda o elemento HTML que será povoado
    const corpoTabela = document.getElementById('corpo-tabela-1');

    // Célula referente ao total da população
    const total1 = document.getElementById('total-1');

    provincias.forEach(prov => {
        // Cria um elemento de linha (tr)
        const linha = document.createElement('tr');

        // Preenche o HTML da linha com template literals
        linha.innerHTML = `
            <td><img src='${prov.bandeira}' alt='${prov.nome_original}' class='bandeira'></td>
            <td>${prov.nome_original}</td>
            <td>${prov.nome_portugues}</td>
            <td>${prov.capital}</td>
            <td>${prov.cid_populosa}</td>
            <td>${prov.populacao.toLocaleString('pt-BR')}</td>
        `;

        // Adiciona a linha ao corpo da tabela
        corpoTabela.appendChild(linha);
    });

    // Adiciona o total na célula corresponte
    total1.innerHTML = calcularTotal(provincias).toLocaleString('pt-BR')
}

// Função para povoar a tabela
function popularTabela2() {
    // Guarda o elemento HTML que será povoado
    const corpoTabela = document.getElementById('corpo-tabela-2');

    // Célula referente ao total da população
    const total2 = document.getElementById('total-2');

    caribenhos.forEach(caribe => {
        // Cria um elemento de linha (tr)
        const linha = document.createElement('tr');

        // Preenche o HTML da linha com template literals
        linha.innerHTML = `
            <td><img src='${caribe.bandeira}' alt='${caribe.nome_original}' class='bandeira'></td>
            <td>${caribe.nome_original}</td>
            <td>${caribe.nome_portugues}</td>
            <td>${caribe.capital}</td>
            <td>${caribe.populacao.toLocaleString('pt-BR')}</td>
        `;

        // Adiciona a linha ao corpo da tabela
        corpoTabela.appendChild(linha);
    });

    // Adiciona o total na célula corresponte
    total2.innerHTML = calcularTotal(caribenhos).toLocaleString('pt-BR')
}

// Função para povoar a tabela
function popularTabela3() {
    // Guarda o elemento HTML que será povoado
    const corpoTabela = document.getElementById('corpo-tabela-3');

    // Célula referente ao total da população
    const total3 = document.getElementById('total-3');

    paises.forEach(pais => {
        // Cria um elemento de linha (tr)
        const linha = document.createElement('tr');

        // Preenche o HTML da linha com template literals
        linha.innerHTML = `
            <td><img src='${pais.bandeira}' alt='${pais.nome_original}' class='bandeira'></td>
            <td>${pais.nome_original}</td>
            <td>${pais.nome_portugues}</td>
            <td>${pais.capital}</td>
            <td>${pais.populacao.toLocaleString('pt-BR')}</td>
        `;

        // Adiciona a linha ao corpo da tabela
        corpoTabela.appendChild(linha);
    });

    // Adiciona o total na célula corresponte
    total3.innerHTML = calcularTotal(paises).toLocaleString('pt-BR')
}

function calcularTotal(lista) {
    total = 0
    lista.forEach(item => {
        total += item.populacao
    });
    return total
}