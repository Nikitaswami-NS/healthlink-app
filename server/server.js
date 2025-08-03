const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/doctors', (req, res) => res.json(doctors));
app.get('/api/doctors/:id', (req, res) => {
  const doctor = doctors.find(each => each.id === parseInt(req.params.id));
  res.json(doctor);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));