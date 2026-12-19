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
- iOS and Android browsers

## Developer manual:
(The following is written with the assumption that all of this will be done in Visual Studio Code)
This website uses PokéAPI for Pokémon information and images. Documentation is available here https://pokeapi.co/v2.
### In order to modify this code on your own device:
- You must first install the latest version of Node. This can be done at https://www.freecodecamp.org/news/node-version-manager-nvm-install-guide/.
- Clone this repo.
- Right click the project folder and select "Open in Integrated Terminal".
- In the terminal, type "npm init" and press enter. Make the description and author whatever you want, but keep everything else the same. Press enter once finished to finish the initialization process.
- In the terminal, type "npm install @supabase/supabase-js body-parser express nodemon dotenv convert" and press enter to install all dependencies.
### In order to run this code on a server:
- In the terminal, type "npm start" and press enter to start up a server. In your browser, go to "localhost:3000". Changes made to the code can now be seen in your browser, though this may require you to refresh your page to see.
- To restart the server, type "rs" in your terminal then press enter.
- To stop running the server, press Ctrl + C in your terminal.
### Plans for future development:
- Addition of all Pokémon after Pecharunt once Pokémon Winds and Waves releases, as well as any Pokémon after that.
- The ability to search, filter, and sort Pokémon on the Pokédex page.
  - Also a way to avoid making 1025 API requests help
- Optimization of loading the Pokédex page.
- The ability to see images of additional Pokémon forms in their side panels (e.g. Mega Evolution, gender/regional variants, etc.). Preferably labeled, too.
- More information in each Pokémon's side panel like evolution line, Pokédex entries, etc., as long as PokéAPI has the relevant information.
- Shiny Pokémon toggle.
- Bulbapedia links to each Pokémon on their side panel info.
- Site settings, like dark mode and changing the number of Pokémon displayed per row in the Pokédex page.
