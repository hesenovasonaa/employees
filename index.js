const express = require('express');
const app = express();

const employees = [
    { id: 1, name: 'Leyla', age: 25 },
    { id: 2, name: 'Aysel', age: 30 },
    { id: 3, name: 'Elvin', age: 28 }
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
