const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
    res.sendFile('public/homepage.html', { root: __dirname });
});

app.get('/fakemon_list', (req, res) => {
    res.sendFile('public/fakemon_list.html', { root: __dirname });
});

app.get('/pokedex', (req, res) => {
    res.sendFile('public/pokedex.html', { root: __dirname });
});

app.get('/fakemons', async (req, res) => {
    console.log('Attempting to get all Fakemons');

    const { data, error } = await supabase.from('fakemons').select();

    if (error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({
        message: 'An error occurred when attempting to retrieve your data',
        });
    } else {
        console.log(`Received Data: ${JSON.stringify(data)}`);
        res.json(data);
    }
});

app.post('/fakemon', async (req, res) => {
    console.log('Attempting to add Fakemon');
    console.log(`Request: ${JSON.stringify(req.body)}`);

    const fakemon_name = req.body.fakemon_name;
    const fakemon_type1 = req.body.fakemon_type1;
    const fakemon_type2 = req.body.fakemon_type2;
    const creator_initials = req.body.creator_initials;

    const { data, error } = await supabase
        .from('fakemons')
        .insert([
        {
            fakemon_name: fakemon_name,
            fakemon_type1: fakemon_type1,
            fakemon_type2: fakemon_type2,
            creator_initials: creator_initials,
        },
        ])
        .select();

    if (error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({
        message: 'An error occurred when attempting to save your data',
        });
    } else {
        console.log(`Saved Data: ${JSON.stringify(data)}`);
        res.json(data);
    }
});

app.get('/convert', async (req, res) => {
    const { default: convert } = await import("convert");

    const result = convert(10, "meters").to("feet");

    res.json(result);
});

app.use((req, res) => {
    res.status(404).sendFile('public/404.html', { root: __dirname });
});

app.listen(port, () => {
    console.log(`App is available on port: ${port}`);
});