// MineMods Hub - Server
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Static files (HTML, CSS, Images)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Teri Mods ki List - Yaha apne Mod daal
let mods = [
  {
    id: 1,
    name: "Teleport Map Mod",
    author: "Nikhil",
    version: "1.0",
    downloads: 1250,
    image: "https://via.placeholder.com/300",
    desc: "Ek jagah se dusri jagah instant teleport karo!",
    link: "https://www.curseforge.com/minecraft/mc-mods/teleport-map"
  },
  {
    id: 2,
    name: "Dragon Elytra OP",
    author: "Nikhil",
    version: "1.0",
    downloads: 850,
    image: "https://via.placeholder.com/300",
    desc: "Ender Dragon wali sabse powerful Elytra!",
    link: "https://www.curseforge.com/minecraft/mc-mods/dragon-elytra-op"
  }
];

// API - Sab Mods bhejne ke liye
app.get('/api/mods', (req, res) => {
  res.json(mods);
});

// Home Page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`MineMods Hub chal gaya! http://localhost:${PORT}`);
});
