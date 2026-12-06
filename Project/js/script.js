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

function createListElement(str) {
    const data = document.createElement("li");
    data.innerHTML=str;
    return data;
}

function createContainer(Node)
{
    var deleteButton = document.createElement("button");
    deleteButton.innerHTML = "Delete";
    console.log(deleteButton);
    deleteButton.addEventListener("click", (e) => {
        console.log(e);
    });
    const div = document.createElement("div");
    div.appendChild(Node);
    div.appendChild(deleteButton);
    return(div);
}

function updateList(list)
{
    localStorage.setItem("spending_list",JSON.stringify(spendings))
    
    // const htmlList = spendings.map((value) => {return `<li>Name:${value.name}, speding: ${value.sum}, category: ${value.category}, date: ${value.date}</li><button id="deletebutton">delete</button>`})
    
    const htmlList = spendings.map((value) => {return createContainer(createListElement(`Name:${value.name}, speding: ${value.sum}, category: ${value.category}, date: ${value.date}`))})
    for (const item of htmlList) {
        list.appendChild(item)
    }
}

let spendings = [];

window.onload = () =>
{
    const menu = document.getElementById("menu");
    const list = document.getElementById("list");
    const form = document.getElementById("form");
    let id = 0;

    // button.addEventListener("click",(e) =>
    // {
    //     console.log(e);
    // });

    // list.innerHTML="<p>Hello</p>";
    // // list.appendChild(`<p>Hello</p>`)
    spendings = JSON.parse(localStorage.getItem("spending_list")) || [];
    if (spendings.length != 0) {
        updateList(list);
        id = spendings.reduce((max,value) => max < value.id ? value.id : max, 0);
        console.log(id);
    }
    

    Node
    
    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent the default form submission behavior
        const formData = new FormData(form); // Create a FormData object
        spendings.push(new Spending(formData.get("nameField"),formData.get("costField"),formData.get("categoryField"),formData.get("dateField"),++id))
        console.log(spendings);
        updateList(list);
    });
};