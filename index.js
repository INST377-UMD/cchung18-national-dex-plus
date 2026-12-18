const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
// const { isValidStateAbbreviation } = require('usa-state-validator');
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

// Sample app stuff start
app.get('/', (req, res) => {
    res.sendFile('public/customers.html', { root: __dirname });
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
    console.log('Hello');
    console.log('Attempting to add Fakemon');
    console.log(`Request: ${JSON.stringify(req.body)}`);

    const fakemon_name = req.body.fakemon_name;
    const fakemon_type1 = req.body.fakemon_type1;
    const fakemon_type2 = req.body.fakemon_type2;

    // if (!isValidStateAbbreviation(state)) {
    //     console.log(`State: ${state} is Invalid`);
    //     res.statusCode = 400;
    //     res.json({
    //     message: `${state} is not a valid 2 Letter Abbreviation for a state`,
    //     });
    //     return;
    // }

    const { data, error } = await supabase
        .from('fakemons')
        .insert([
        {
            fakemon_name: fakemon_name,
            fakemon_type1: fakemon_type1,
            fakemon_type2: fakemon_type2,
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
// Sample app stuff end

app.listen(port, () => {
    console.log(`App is available on port: ${port}`);
});