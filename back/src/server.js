import express from 'express';

const APP = express();
const PORT = 4000;

APP.get("/api/health", (req, res) => {
    res.json({ok : true});
});

APP.listen(3000, () => {
    console.log(`Le server est bien démarrer sur le port ${PORT}`);   
});