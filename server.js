const express = require('express');
const app = express();
const port = 3100;

//midleware data
app.use(express.json());


let idSeq = 3; //deklarasi id

//dummy data
let movies = [
    {id:1, title: 'lotr', director: 'Peter jackson', year: 1999},
    {id:2, title: 'tukar bubur naik haji', director: 'dino febiyan', year: 2006},
    {id:3, title: 'spiderman', director: 'sherly', year: 2010},
];
//console.log(movies);

let directors = [
    {id:1, name: 'Dino Febiyan', birthdayYear: 2006},
    {id:2, name: 'Sherly Agista', birthdayYear: 2007},
    {id:3, name: 'Dimas Adidya', birthdayYear: 2000},
]
//console.log(directors);

app.get('/', (req,res) => {
    res.send('Selamat datang di server node.js');
});


//TUGAS PRAKTIKUM 
//get all data
app.get('/directors', (req,res) =>{
    res.json(directors);
});

//get data by id
app.get('/directors/:id',(req,res) => {
    const director = directors.find(d => d.id === parseInt(req.params.id));
    if (director){
        res.json(director);
    } else {
        res.status(404).json({error: 'Directors not found'});
    }
});

//add new director
app.post('/directors', (req,res) => {
    const {name, birthdayYear} = req.body || {};
    if (!name || !birthdayYear) {
        return res.status(400).json({ error: 'name and birthday year must be filled in!'});
    }
    const newDirector = {id: ++idSeq, name, birthdayYear};
    directors.push(newDirector);
    res.status(201).json(newDirector);
});

//updtae data director
app.put('/directors/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const directorIndex = directors.findIndex(d => d.id === id);
    if (directorIndex === -1){
        return res.status(404).json({error: 'director not foubd'});
    }
    const { name, birthdayYear} = req.body || {};
    const updatedDirector = {id, name, birthdayYear};
    directors[directorIndex] = updatedDirector;
    res.json(updatedDirector);
});

//delete data director
app.delete('/directors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const directorIndex = directors.findIndex(d => d.id === id);
    if (directorIndex === -1) {
        return res.status(404).json({error: "director not found"});
    }
    directors.splice(directorIndex, 1);
    res.status(204).send();
});

//CRUD FILM
// GET /movies - Melihat data film
app.get('/movies', (req,res) =>{
    res.json(movies);
});

app.get('/movies/:id', (req, res) => {
    const movie = movies.find(m => m.id === parseInt(req.params.id));
    if (movie) {
        res.json(movie);
    } else {
         res.status(404).json({error: 'Movie not found'});
    }
});

// POST /movies - Menambahkan film baru
app.post('/movies', (req, res) => {
    const { title, director, year } = req.body || {};
    if (!title || !director || !year) {
        return res.status(400).json({ error: 'title, director, dan year wajib diisi' });
    }
    const newMovie = { id: ++idSeq, title, director, year };
    movies.push(newMovie);
    res.status(201).json(newMovie);
});
// PUT /movies/:id - Memperbarui data film
app.put('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan' });
    }
    const { title, director, year } = req.body || {};
    const updatedMovie = { id, title, director, year };
    movies[movieIndex] = updatedMovie;
    res.json(updatedMovie);
});
// DELETE /movies/:id - Menghapus film
app.delete('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan' });
    }
    movies.splice(movieIndex, 1);
    res.status(204).send(); // Tidak mengembalikan body
});



// Error handler
app.use((err, req, res, _next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server' });
});


app.listen(port, () => {
    console.log(`server runing on localhost ${port}`);
})