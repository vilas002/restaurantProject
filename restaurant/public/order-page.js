let nameEle = document.getElementById("name");
let itemEle = document.getElementById("item");
let orderBtnEle = document.getElementById("orderBtn");
let data = {
    name : "",
    item : ""
};

orderBtnEle.addEventListener("click", async function(){
    data.name = nameEle.value;
    data.item = itemEle.value;
    console.log(data);
    let options = {
        method :"POST",
        headers : {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }
    const response = await fetch("/order",options);
    const result = await response.json();
    console.log(result);
});