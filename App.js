const express = require('express');
const app = express();

app.use(express.json());

const PORT = 5000;

app.get('/', (req, res) => {
    res.send('HELLO World!');
});

let products = [
    {
        id: 1,
        name: "iPhone",
        price: 1000000,
        description: "Apple",
        model: "iPhone 12 Pro Max",
        brand: "Apple",
        category: "Mobile Phone"
    }
];
let nextid = 2;

app.post('/products', (req, res) => {
    const { name, price, description, model, brand, category } = req.body;
    const newProduct = {
        id: nextid++,
        name: name,
        price: price,
        description: description,
        model: model,
        brand: brand,
        category: category
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.get('/products', (req, res) => {
    res.status(200).json(products);
});

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
});

app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const { name, price, description, model, brand, category } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;
    if (model !== undefined) product.model = model;
    if (brand !== undefined) product.brand = brand;
    if (category !== undefined) product.category = category;

    res.status(200).json(product);
});

app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const deleted = products.splice(index, 1)[0];
    res.status(200).json({ message: 'Product deleted', product: deleted });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

