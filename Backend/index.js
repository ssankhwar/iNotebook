const main = require('./db');
const express = require('express');
const cors = require('cors');

const app = express()
const port = 5000

const allowedOrigins = [ 'http://localhost:3000'];

app.use(cors({
  origin: allowedOrigins
}));

main().catch(err => console.log(err));


app.use(express.json())

app.use('/api/auth', require('./routes/auth'))
app.use('/api/note', require('./routes/note'))


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

