const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    eventName: { type: String, required: true }
});

// Prevent duplicate registrations for the same event by the same user
registrationSchema.index({ email: 1, eventName: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);