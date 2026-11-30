const express = require("express");


const app = express();
app.use(express.json());
let orders = []
app.get("/", (request, response) => {
    response.send('Hello Well come to Restaurant');
})

app.post("/order", (request, response) => {
    orders.push(request.body);
    response.send(orders);
})

app.get("/order/count", (request, response) => {
    response.send(`Number of orders till Now Taken ${orders.length}`)
})
app.listen(3000, () => {
    console.log(`Server is Running on http://localhost:3000`);
})