
import express from 'express';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!')
});

app.get('/about', (req, res) => {
  res.send('Welcome to the About page!');
});

app.get('/contact', (req, res) => {
  res.send(
    `
    <html><body>
      <form action="/submit" method="post">
        <label for="fname">First name:</label><br>
        <input type="text" id="fname" name="fname" placeholder="John"><br>
        <label for="lname">Last name:</label><br>
        <input type="text" id="lname" name="lname" placeholder="Doe"><br><br>
        <input type="submit" value="Submit">
      </form>
    </html></body>
    `
  );
});

app.post('/submit', (req, res) => {
  const {fname, lname} = req.body;
  res.send(`Thanks for submitting, ${fname} ${lname}!`);
});

app.get('/people', (req, res) => {
  const {letter} = req.query;
  const people = [
    'Alice', 'Bob', 'Charlie', 'Daniela', 'Ella', 'Fred', 'Gaurav'
  ];
  const result = people.find(p => p[0].toLowerCase() === letter[0].toLowerCase());
  res.send(result ? result : `No person found for ${letter}`);
});

app.get('/person/:id', (req, res) => {
  const {id} = req.params;
  if (isNaN(Number(id))) {
    res.status(400).send("BAD REQUEST: Person ID must be a number");
    return;
  }
  res.send(`You asked for person ${id}`);
});

app.get('/league/:leaguename/team/:teamname', (req, res) => {
  const {leaguename, teamname} = req.params;
  res.send(`You want to know about the ${teamname}? They're in the ${leaguename}!`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});