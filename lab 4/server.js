
const express = require('express');
const app = express();

const PORT = 3000;


const products = [
    {
        id: 1,
        name: "Lip Butter Balm",
        price: 1200,
        category: "Skincare"
    },
    {
        id: 2,
        name: "Face Wash",
        price: 850,
        category: "Skincare"
    },
    {
        id: 3,
        name: "Moisturizer",
        price: 1500,
        category: "Skincare"
    },
    {
        id: 4,
        name: "Sunscreen",
        price: 1800,
        category: "Skincare"
    },
    {
        id: 5,
        name: "Body Lotion",
        price: 1100,
        category: "Body Care"
    }
];

app.use(express.static(__dirname));

app.get('/api/products', (req, res) => {
    res.status(200).json(products);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
