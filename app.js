const buttonElement = document.querySelector("button")
const textElement = document.querySelector("span")

let text = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, soluta beatae. Consequatur, soluta! Voluptas eveniet ratione totam laborum neque quod odit, repudiandae id deserunt voluptates tempore. Quam ab fugit veritatis!
Necessitatibus aliquam minima vel! Deserunt libero provident, reiciendis corrupti aut nesciunt illo obcaecati? Praesentium aspernatur sed rerum soluta! Libero corporis praesentium dolore, accusantium beatae ipsum aut et iste neque quam.
Harum sapiente vel ab eaque ipsum voluptatibus placeat laborum omnis! Facilis quos maxime eum earum consequatur reiciendis, magni porro dolor labore vero iure illo dolorum. Aliquam eligendi quo esse nisi!
Quis aut voluptatibus, optio dolorem sit molestiae, distinctio repellat temporibus, quasi id commodi veritatis impedit quo! Velit alias voluptatum labore ipsum, pariatur iure quis distinctio fuga iusto maxime eligendi praesentium?
Quae hic rem repellendus iure, a nobis error dolorum doloremque dolores ipsam culpa sapiente suscipit tempore? Voluptates eius facilis perferendis ipsam odit, consequatur ut doloremque vitae iste, quo, itaque ipsa.`

    let shortText = text.split(" ", 5)
    console.log(shortText)

    let newtext = ""

  
    for (let i = 0; i < shortText.length; i++) {
        const element = shortText[i];

        newtext = newtext + " " + element

        console.log(newtext)


        
    }

    const spanElement = document.createElement("span")
    spanElement.classList.add("text")

    spanElement.textContent = newtext + "..."
    textElement.appendChild(spanElement)


function readMore() {
    console.log("test")
    if(buttonElement.textContent === "Read more") {
        spanElement.textContent = text
        buttonElement.textContent = "Read Less"
    } else {
        spanElement.textContent = newtext + "..."
        buttonElement.textContent = "Read more"
    }

}

