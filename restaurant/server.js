const express = require("express");

const app = express();

app.get("/", (request, response) => {
    response.send('Hello Well come to Restaurant');
})

app.listen(3000, () => {
    console.log(`Server is Running on http://localhost:3000`);
})