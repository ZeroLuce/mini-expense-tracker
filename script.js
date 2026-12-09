
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    const name = document.getElementById("name").value;
    const amount = Number(document.getElementById("amount").value);

    if (!name.trim() || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid name and amount!");
        return;
    }

    expenses.push({ name, amount });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";

    displayExpenses();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const item = document.createElement("li");
        item.textContent =
            `${expense.name} - Rs. ${expense.amount} `;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => deleteExpense(index);

        item.appendChild(button);
        list.appendChild(item);
    });

    document.getElementById("total").textContent = total;
}

displayExpenses();
