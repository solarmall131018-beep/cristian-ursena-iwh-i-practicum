require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom object data. Pass this data along to the front-end and create a new pug template in the views folder.

// * Code for Route 1 goes here

app.get('/update-cobj', (req, res) => {
  res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});


app.post('/update-cobj', async (req, res) => {
  const url = 'https://api.hubapi.com/crm/v3/objects/2-258737076';
  const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
  };
  const inverter = {
    properties: {
      name: req.body.name,
      brand: req.body.brand,
      power_kw: req.body.power_kw
    }
  };

  try {
    await axios.post(url, inverter, { headers });
    res.redirect('/');
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send('Nu s-a putut salva.');
  }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));