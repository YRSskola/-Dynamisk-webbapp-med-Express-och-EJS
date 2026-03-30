const express = require("express");
const app = express();
const expressLayouts = require("express-ejs-layouts");

// Middleware
app.use(express.urlencoded({ extended: true })); // för POST-formulär
app.use(express.static("public")); // css, bilder
app.use(expressLayouts);

// Set EJS
app.set("view engine", "ejs");

// Data i RAM
let entries = []; // Gästbok inlägg

// Routes
// 1. Startsida
app.get("/", (req, res) => {
    res.render("index", { title: "Välkommen till Gästboken" });
});

// 2. Formulär för nytt inlägg
app.get("/create-entry", (req, res) => {
    res.render("form", { title: "Skriv ett inlägg", error: null });
});

app.post("/create-entry", (req, res) => {
    const { name, message } = req.body;

    // Enkel validering
    if (!name || !message || message.length < 5) {
        return res.render("form", { title: "Skriv ett inlägg", error: "Namn och meddelande måste fyllas i. Meddelandet måste vara minst 5 tecken." });
    }

    // Lägg till i RAM
    entries.push({ name, message, date: new Date().toLocaleString() });

    res.redirect("/entries");
});

// 3. Visa alla inlägg
app.get("/entries", (req, res) => {
    res.render("entries", { title: "Alla Gästboksinlägg", entries });
});

// Starta server
app.listen(3000, () => {
    console.log("Servern körs på http://localhost:3000");
});