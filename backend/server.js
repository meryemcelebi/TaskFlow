const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB bağlandı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

app.get('/', (req, res) => {
    res.send('TaskFlow çalışıyor!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor`);
});
// Router'ları ekle
const authRouter = require('./router/auth');
app.use('/api', authRouter);