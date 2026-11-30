const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static('public'));

app.post("/order", (req, resp) => {
    console.log(req.body);
    resp.json(`Order Received successfully`);
})

// let orders = []
// app.get("/", (request, response) => {
//     response.send('Hello Well come to Restaurant');
// })

// app.post("/order", (request, response) => {
//     orders.push(request.body);
//     response.send(orders);
// })

// app.get("/order/count", (request, response) => {
//     response.send(`Number of orders till Now Taken ${orders.length}`)
// })

// app.put("/order/:name", (request, response) => {
//     const name = request.params.name;
//     const item = request.body.item;
//     console.log(name);
//     const index = orders.findIndex(order => order.name === name);
//     console.log(index);
//     if(index !== -1){
//         orders[index].item = item;
//         response.send("order is Updated Successfully");
//     }else{
//         response.send(`Order not Updated `)
//     }
// })

// app.get("/order/:name", (request, response) => {
//     const name = request.params.name;
//     const index = orders.findIndex(order => order.name === name);
//     response.send(orders[index]);
// })
// app.delete("/order/:name", (request, response) => {
//     const name = request.params.name;
//     const index = orders.findIndex(order => order.name === name);
//     if(index !== -1){
//         orders.splice(index, 1);
//         response.send(`${name} Order Deleted Successfully`);
//     }else{
//         response.send(`Not deleted your requesting person details`);
//     }
// })
// app.get("/order", (request, response) => {
//     if(orders.length > 0){
//         response.send(orders);
//     }else{
//         response.send(`There is no orders now`);
//     }
// })
app.listen(3000, () => {
    console.log(`Server is Running on http://localhost:3000`);
})