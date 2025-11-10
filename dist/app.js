"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const todos_1 = require("./routes/todos");
const app = (0, express_1.default)();
app.use('/todos', todos_1.default);
app.use((error, req, res, next) => {
    res.json({ message: error.message });
});
app.listen(3011, () => {
    console.log('Server is started at http://localhost:3011');
});
//# sourceMappingURL=app.js.map