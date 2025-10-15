const express = require('express')
const app = express()
const PORT = 3000

app.get('/', (req, res) => {
  res.send('Hola mundo!')
})
app.get('/html', (req, res) => {
  res.send('<h1>Hola mundo!</h1>')
})
app.get('/json', (req, res) => {
  res.send({ mensaje: 'Hola mundo!', numero: 123, fecha: new Date(), lista: [1, 2, 3] })
})
app.get('/contacto', (req, res) => {
  res.send('Esta es la página de contacto')
})
app.get('/nosotros', (req, res) => {
  res.send('Aquí podemos encontrar más información sobre nosotros')
})
app.get('/contacto/telefono', (req, res) => {
  res.status(200).send('Este es el número de teléfono: +54 11 223344')
})
app.get('/contacto/correo', (req, res) => {
  res.status(200).send('Este es el correo de contacto')
})
// middleware para atrapar cualquier ruta que no exista
app.use((req, res) => {
  res.status(404).send('Página no encontrada')
})

app.listen(PORT, () => {
  console.log(`App está escuchando en: http://localhost:${PORT}`)
})
