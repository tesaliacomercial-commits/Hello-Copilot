// Calcula el n-ésimo número de Fibonacci
function calculateFibonacci(n) {
    if (n <= 0) {
        return "Input should be a positive integer.";
    } else if (n === 1) {
        return 0;
    } else if (n === 2) {
        return 1;
    } else {
        let a = 0, b = 1;
        for (let i = 2; i < n; i++) {
            [a, b] = [b, a + b];
            console.log(`Valor de b: ${b}`);
        }
        return b;
    }
}

// Valida una lista de correos electrónicos
function validateEmails(emailList) {
    const validEmails = [];
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    for (const email of emailList) {
        if (emailPattern.test(email)) {
            validEmails.push(email);
        }
    }
    return validEmails;
}

// Consulta la PokeAPI y retorna los datos de un Pokémon concreto
async function getPokemonData(pokemonName) {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;
    try {
        const response = await fetch(url);
        if (response.ok) {
            return await response.json();
        } else {
            return `No se encontró información para el Pokémon: ${pokemonName}`;
        }
    } catch (error) {
        return `Error al consultar la API: ${error}`;
    }
}
