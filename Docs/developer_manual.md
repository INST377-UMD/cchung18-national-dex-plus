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
### Backend
`index.js` contains the following backend routes:

- `GET /api/shops`
  - external Auto BodyShop Near API
  - examples:
    - `/api/shops?zip=20740`
    - `/api/shops?city=Houston&state=TX`

- `GET /api/favorites`
  - reads favorites from Supabase

- `POST /api/favorites`
  - writes favorites to Supabase