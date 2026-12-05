class Spending
{
    name;
    sum;
    category;
    date;
    id;

    constructor(name,sum,category,date,id)
    {
        this.name = name;
        this.sum = sum;
        this.category = category;
        this.date = date;
        this.id = id;
    }
}

window.onload = () =>
{
    const menu = document.getElementById("menu");
    const list = document.getElementById("list");
    const form = document.getElementById("form");
    let id = 0;
    let spendings = [];

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent the default form submission behavior
        const formData = new FormData(form); // Create a FormData object
        spendings.push(new Spending(formData.get("nameField"),formData.get("costField"),formData.get("categoryField"),formData.get("dateField"),id++))
        console.log(spendings);
    });
};