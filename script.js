document.getElementById("filmForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const input = document.getElementById("filmInput").value.trim().toLowerCase();
    const resultDiv = document.getElementById("result");

    if (!input) {
        resultDiv.innerHTML = "<p>Por favor, digite o nome de um filme.</p>";
        return;
    }

    fetch("https://ghibliapi.vercel.app/films")
        .then(response => response.json())
        .then(data => {
            // Procura por título exato ou título que contenha o texto inserido
            const filme = data.find(f => f.title.toLowerCase() === input) ||
                          data.find(f => f.title.toLowerCase().includes(input));

            if (filme) {
                resultDiv.innerHTML = `
                    <div class="result-card">
                        <h3>${filme.title}</h3>
                        <p><strong>Diretor:</strong> ${filme.director}</p>
                        <p><strong>Ano de Lançamento:</strong> ${filme.release_date}</p>
                        <p><strong>Descrição:</strong> ${filme.description}</p>
                    </div>
                `;
            } else {
                resultDiv.innerHTML = "<p><strong>Filme não encontrado.</strong></p>";
            }
        })
        .catch(error => {
            console.error("Erro ao buscar dados:", error);
            resultDiv.innerHTML = "<p>Ocorreu um erro ao buscar o filme. Tente novamente mais tarde.</p>";
        });
});
