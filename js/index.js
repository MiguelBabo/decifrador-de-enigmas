const lat = 333044
const lon = 361754

const latInput = document.getElementById("latInput")
const lonInput = document.getElementById("lonInput")

const container1 = document.getElementById("container1")
const errorMessage = document.getElementById("errorMessage")

const sendButton = document.getElementById("sendButton")

sendButton.addEventListener("click", () => {
    if (latInput.value == lat && lonInput.value == lon) {
        container1.style.display = "none"
    } else {
        errorMessage.style.display = "flex"
    }
})