const countries = ["Síria", "Alemanha", "Turquia", "Grécia"]

const country1 = document.getElementById("country1")
const country2 = document.getElementById("country2")
const country3 = document.getElementById("country3")
const country4 = document.getElementById("country4")

const errorMessage = document.getElementById("errorMessage")

const sendButton = document.getElementById("sendButton")

sendButton.addEventListener("click", () => {
    const inputCountries = [country1.value, country2.value, country3.value, country4.value]

    const wrongInputs = inputCountries
        .map((value, index) => !countries.includes(value) ? index + 1 : null)
        .filter(index => index !== null)

    if (wrongInputs.length === 0) {
        errorMessage.textContent = "Todos os países estão corretos!"
        errorMessage.style.color = "green"
    } else {
        errorMessage.textContent = `Campo ${wrongInputs.join(", ")} incorreto(s), tente novamente!`
        errorMessage.style.color = "red"
    }

    errorMessage.style.display = "block"

})
