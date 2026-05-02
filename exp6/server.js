const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Person = require('./models/Person');
const Registration = require('./models/Registration');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error(err));

// ==========================================
// API ROUTES
// ==========================================

// 1. Add a Person to the Database
app.post('/persons', async (req, res) => {
    try {
        const newPerson = new Person(req.body);
        await newPerson.save();
        res.status(201).json({ message: "Person added to database successfully!" });
    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ error: "Email already exists in database." });
        res.status(500).json({ error: error.message });
    }
});

// 2. Register for an Event (WITH CUSTOM VALIDATION)
app.post('/registrations', async (req, res) => {
    try {
        const { email, eventName } = req.body;

        // CUSTOM LOGIC: Check if person exists in the DB first
        const person = await Person.findOne({ email });
        
        if (!person) {
            return res.status(404).json({ 
                error: "Access Denied: You must be added to the database before registering for an event." 
            });
        }

        // If person exists, create the registration using their stored name
        const newRegistration = new Registration({
            name: person.name,
            email: person.email,
            eventName: eventName
        });

        await newRegistration.save();
        res.status(201).json({ message: `Successfully registered for ${eventName}!` });

    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ error: "You are already registered for this specific event." });
        res.status(500).json({ error: error.message });
    }
});

// 3. View All Registrations
app.get('/registrations', async (req, res) => {
    try {
        const registrations = await Registration.find();
        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Cancel a Registration
app.delete('/registrations/:id', async (req, res) => {
    try {
        await Registration.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Registration cancelled successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));