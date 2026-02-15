// SUA CHAVE DA API TMDb
const API_KEY = "67dde7a5697c4d9de9334460ea592fa7"


// Função principal chamada pelo botão
async function buscarFilme() {

    const humor = document
        .getElementById("inputHumor")
        .value
        .toLowerCase()

    const generoId = mapearHumorParaGenero(humor)

    if (!generoId) {

        document.getElementById("resultado").innerHTML =
            "❌ Não entendi seu humor. Tente: feliz, triste, animado, apaixonado."

        return
    }

    const filme = await buscarFilmePorGenero(generoId)

    mostrarResultado(filme)
}


// Converte humor em gênero do TMDb
function mapearHumorParaGenero(humor) {

    if (humor.includes("feliz") || humor.includes("animado")) {
        return 35 // Comédia
    }

    if (humor.includes("triste")) {
        return 18 // Drama
    }

    if (humor.includes("apaixonado") || humor.includes("romantico")) {
        return 10749 // Romance
    }

    if (humor.includes("raiva") || humor.includes("odio")) {
        return 28 // Ação
    }

    if (humor.includes("medo") || humor.includes("terror")) {
        return 27 // Terror
    }

    return null
}


// Busca filme popular do gênero
async function buscarFilmePorGenero(generoId) {

    const paginaAleatoria = Math.floor(Math.random() * 10) + 1

    const url =
        `https://api.themoviedb.org/3/discover/movie` +
        `?api_key=${API_KEY}` +
        `&with_genres=${generoId}` +
        `&language=pt-BR` +
        `&sort_by=popularity.desc` +
        `&vote_count.gte=1000` +
        `&primary_release_date.gte=2000-01-01` +
        `&page=${paginaAleatoria}`


    const resposta = await fetch(url)

    const dados = await resposta.json()

    const filmes = dados.results

    const indiceAleatorio =
        Math.floor(Math.random() * filmes.length)

    return filmes[indiceAleatorio]
}


// Mostra resultado na tela
function mostrarResultado(filme) {

    const resultado =
        document.getElementById("resultado")

    resultado.innerHTML = `

        <h2>${filme.title}</h2>

        <p>${filme.overview}</p>

        <img 
            src="https://image.tmdb.org/t/p/w500${filme.poster_path}"
            style="margin-top:15px;border-radius:10px;"
        >

    `
}
