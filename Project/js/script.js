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

function createContainer(Node,id,list)
{
    var deleteButton = document.createElement("button");
    deleteButton.innerHTML = "Delete";
    deleteButton.name = `element_${id}`;
    deleteButton.addEventListener("click", (e) => {
        // console.log(parseInt(e.srcElement.name.replace("element_","")));
        let number = parseInt(e.srcElement.name.replace("element_",""));
        spendings = spendings.filter(e=>e.id != number);
        updateList(list);
    });
    
    const div = document.createElement("div");
    div.appendChild(Node);
    div.appendChild(deleteButton);
    return(div);
}

function updateList(list)
{
    list.innerHTML="";
    localStorage.setItem("spending_list",JSON.stringify(spendings))
    
    const htmlList = spendings.map((value) => {return createContainer(createListElement(`Name:${value.name}, speding: ${value.sum}, category: ${value.category}, date: ${value.date}`),value.id,list)})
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

    spendings = JSON.parse(localStorage.getItem("spending_list")) || [];
    if (spendings.length != 0) {
        updateList(list);
        id = spendings.reduce((max,value) => max < value.id ? value.id : max, 0);
    }
    

    Node
    
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(form);
        if (spendings.length == 0) {
            id = 0;
        }
        spendings.push(new Spending(formData.get("nameField"),formData.get("costField"),formData.get("categoryField"),formData.get("dateField"),++id))
        updateList(list);
    });
};