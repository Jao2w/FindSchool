
const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");

let items = JSON.parse(localStorage.getItem("findschool-items")) || [];

function saveItems() {
    localStorage.setItem("findschool-items", JSON.stringify(items));
}

function renderItems(filter = "") {
    itemList.innerHTML = "";

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(filter.toLowerCase())
    );

    if (filteredItems.length === 0) {
        itemList.innerHTML = "<p>Nenhum objeto encontrado.</p>";
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = "Descrição: " + item.description;

        const location = document.createElement("p");
        location.textContent = "Local: " + item.location;

        card.append(title, description, location);

        if (item.returned) {
            const status = document.createElement("p");
            status.className = "returned";
            status.textContent = "Status: Devolvido";
            card.appendChild(status);
        } else {
            const status = document.createElement("p");
            status.textContent = "Status: Disponível";
            card.appendChild(status);

            const returnButton = document.createElement("button");
            returnButton.textContent = "Marcar como devolvido";
            returnButton.addEventListener("click", () => {
                item.returned = true;
                saveItems();
                renderItems(search.value);
            });

            card.appendChild(returnButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Excluir";
        deleteButton.className = "remove";

        deleteButton.addEventListener("click", () => {
            items = items.filter(current => current.id !== item.id);
            saveItems();
            renderItems(search.value);
        });

        card.appendChild(deleteButton);
        itemList.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const item = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim(),
        returned: false
    };

    items.push(item);
    saveItems();

    form.reset();
    renderItems(search.value);
});

search.addEventListener("input", function() {
    renderItems(search.value);
});

renderItems();

