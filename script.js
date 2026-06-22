function mostrarInfo(tipo) {
    const resultadoDiv = document.getElementById('resultado');
    const titulo = document.getElementById('titulo-info');
    const texto = document.getElementById('texto-info');

    // Mostra a caixinha na tela
    resultadoDiv.style.display = 'block';

    if (tipo === 'campo') {
        // Estilo e texto quando clica no botão verde (Campo)
        resultadoDiv.style.backgroundColor = '#e8f5e9'; // Fundo verde claro
        resultadoDiv.style.borderLeft = '6px solid #4caf50'; // Borda verde escura
        titulo.style.color = '#2e7d32';
        
        titulo.innerText = '🌾 Explicação sobre o Campo (Espaço Rural)';
        texto.innerText = 'O campo é o espaço da produção primária. Suas principais atividades são a agricultura (plantio de grãos, frutas e vegetais), a pecuária (criação de gados, aves e suínos) e o extrativismo. Ele se caracteriza por apresentar grandes áreas verdes, menor concentração de pessoas, casas mais afastadas e uma rotina muito ligada à natureza e ao clima. É de lá que sai o alimento que consumimos todos os dias.';
    
    } else if (tipo === 'cidade') {
        // Estilo e texto quando clica no botão azul (Cidade)
        resultadoDiv.style.backgroundColor = '#e3f2fd'; // Fundo azul claro
        resultadoDiv.style.borderLeft = '6px solid #2196f3'; // Borda azul escura
        titulo.style.color = '#1565c0';
        
        titulo.innerText = '🏢 Explicação sobre a Cidade (Espaço Urbano)';
        texto.innerText = 'A cidade é o espaço da transformação e dos serviços. Ela concentra a maior parte da população, prédios, trânsito, asfalto e indústrias. Suas principais atividades estão no comércio, nos bancos, nas escolas, hospitais e no desenvolvimento de tecnologias. A cidade depende do campo para receber alimentos e matérias-primas, e em troca, envia para o campo produtos industrializados, roupas, remédios e maquinários.';
    }
}