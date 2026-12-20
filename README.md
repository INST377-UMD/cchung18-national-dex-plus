# cchung18-national-dex-plus
Connor Chung - INST377 semester project repository

## Project title: Pokémon National Pokédex Plus
Description: A website that shows all Pokémon from Bulbasaur to Pecharunt. It shows each Pokémon's name, typings, height, weight, and the generation the Pokémon first appeared in. Additionally, users can create their own Pokémon, or Fakémon. This is currently limited to the Fakémon's name and typings. Fakémon created by a user can be seen by all future users.
### Target browsers:
- Primarily for use on desktop computers, as the UI is not mobile friendly (needs testing).
- Google Chrome
- Safari
- Firefox
- Microsoft Edge

## Developer manual:
(The following is written with the assumption that all of this will be done in Visual Studio Code)
This website uses PokéAPI for Pokémon information and images. Documentation is available here https://pokeapi.co/v2.
### In order to modify this code on your own device:
- You must first install the latest version of Node. This can be done at https://www.freecodecamp.org/news/node-version-manager-nvm-install-guide/.
- Clone this repo.
- Right click the project folder and select "Open in Integrated Terminal".
- In the terminal, type "npm init" and press enter. Make the description and author whatever you want, but keep everything else the same. Press enter once finished to finish the initialization process.
- In the terminal, type "npm install @supabase/supabase-js body-parser express nodemon dotenv convert fuse.js" and press enter to install all dependencies.
### In order to run this code on a server:
- In the terminal, type "npm start" and press enter to start up a server. In your browser, go to "localhost:3000". Changes made to the code can now be seen in your browser, though this may require you to refresh your page to see.
- To restart the server, type "rs" in your terminal then press enter.
- To stop running the server, press Ctrl + C in your terminal.
### Backend:
`index.js` contains the following backend routes:
- `GET /fakemons`: Reads Fakémons from Supabase
- `POST /fakemon`: Writes Fakémons to Supabase
`public/natdexscript.js` contains several GET requests to PokéAPI
### Setting up Supabase:
- Go to https://supabase.com/. If you haven't, create an account and organization
- Create a new project. Under security, make sure everything but the third option is enabled.
- In the side panel, go to Table Editor and create a new table. Disable RLS. Create four columns, named fakemon_name, fakemon_type1, fakemon_type2, and creator_initials. Set all of their types to varchar.
- Create a .env file and create two variables called SUPABASE_URL and SUPABASE_KEY. Make sure that the .env file is in .gitignore. DO NOT COMMIT .ENV.
- Press the green Connect button at the top of the page. Scroll down to Add files. Copy the Supabase URL and set SUPABASE_URL's value to this. Repeat for the Supabase key and SUPABASE_KEY.
### Setting up Vercel
- Go to https://vercel.com/. If you haven't, create an account using your GitHub account.
- In the top right, click Create New and select Project.
- Find your repo and press Import.
- Copy everything from .env. In Vercel, under Environment Variables, click the first text entry area and paste the things you copied from .env. Set environment type to Production and Preview (doesn't matter too much).
- Click Create Project. In the next page, click Deploy.
### Plans for future development:
- Addition of all Pokémon after Pecharunt once Pokémon Winds and Waves releases, as well as any Pokémon after that.
- The ability to filter and sort Pokémon on the Pokédex page.
  - Also a way to avoid making 1025 API requests help
- Optimization of loading the Pokédex page.
- The ability to see images of additional Pokémon forms in their side panels (e.g. Mega Evolution, gender/regional variants, etc.). Preferably labeled, too.
- More information in each Pokémon's side panel like evolution line, Pokédex entries, etc., as long as PokéAPI has the relevant information.
- Shiny Pokémon toggle.
- Bulbapedia links to each Pokémon on their side panel info.
- Site settings, like dark mode and changing the number of Pokémon displayed per row in the Pokédex page.