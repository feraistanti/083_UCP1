const express = require('express')
const app = express();
const PORT = 3000;
const db = require("./models");
const Buku = require('./models/Buku');
app.use(express.json());
app.use(express.urlencoded({
    extended: false
}));

app.listen(PORT, () => {
    console.log('Server started on port 3000');
})

db.sequelize.sync()
    .then((result) => {
        app.listen(3000, () => {
            console.log('Server Stated');
        })
    })
    .catch((err) => {
        console.log(err);
    })

    app.get('/Buku', async (req, res) => {
        try {
            const Buku =  await db.Buku.findAll();
            res.send(Buku);
        } catch (err) {
            res.send(err);
        }
    });

app.post("/Buku", async (req, res) => {
    const data = req.body;
    try {
        const Buku = await db.Buku.create(data);
        res.send(Buku);
    }catch(err) {
        res.send(err);
    }
});

app.put('/Buku/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    try {
        const Buku = await db.Buku.findByPk(id);
        if (!Buku) {
            return res.status(404).send({ message: 'Buku tidak ditemukan'});
        }

        await Buku.update(data);
        res.send({ message: 'Buku berhasil diupdate', Buku });
    }catch (err) {
        res.status(500).send(err);
    }
});

app.delete('/Buku/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const Buku = await db.Buku.findByPk(id);
        if (!Buku) {
            return res.status(404).send({ message: 'Buku tidak ditemukan' });
        }

        await Buku.destroy();
        res.send({message: 'Buku berhasil dihapus', Buku});
    }catch (err) {
        res.status(50).send(err);
    }
});