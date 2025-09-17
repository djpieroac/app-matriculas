const express = require('express');
const cors = require('cors');


const app = express();

app.use(cors());
app.use(express.json());

// Ejemplo de ruta principal
app.get('/', (req, res) => {
	res.send('API Matriculas funcionando');
});



app.use((err, req, res, next) => {
	console.error(err);
	res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`Servidor escuchando en puerto ${PORT}`);
});
