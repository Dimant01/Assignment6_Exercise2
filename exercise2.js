let historyList = [];

const boxes = document.querySelectorAll(".color-box");

boxes.forEach(box => {
    box.addEventListener("click", () => {
        const color = box.getAttribute("data-color");

        // Change text color
        const text = document.querySelector("#helloText");
        text.style.color = color;

        // Add to history
        historyList.push(color);

        const historyElement = document.querySelector("#history");
        historyElement.innerHTML = "";

        historyList.forEach(c => {
            const li = document.createElement("li");
            li.textContent = c;
            historyElement.appendChild(li);
        });
    });
});