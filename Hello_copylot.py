import requests

def calculate_fibbonacci(n):
    """Calculate the nth Fibonacci number."""
    if n <= 0:
        return "Input should be a positive integer."
    elif n == 1:
        return 0
    elif n == 2:
        return 1
    else:
        a, b = 0, 1
        for _ in range(2, n):
            a, b = b, a + b
            print(f"Valor de b: {b}")
        return b
    
    #Función que analiza un listado de emails y retorna los que son válidos
def validate_emails(email_list):
    """Validate a list of email addresses."""
    import re
    valid_emails = []
    email_pattern = re.compile(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')
    
    for email in email_list:
        if email_pattern.match(email):
            valid_emails.append(email)
    
    return valid_emails

def get_pokemon_data(pokemon_name):
    """Consulta la PokeAPI y retorna los datos de un Pokémon concreto."""
    url = f"https://pokeapi.co/api/v2/pokemon/{pokemon_name.lower()}"
    response = requests.get(url)
    if response.status_code == 200:
        return response.json()
    else:
        return f"No se encontró información para el Pokémon: {pokemon_name}"