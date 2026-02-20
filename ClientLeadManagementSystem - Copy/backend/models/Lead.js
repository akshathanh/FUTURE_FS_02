const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
    },
    source: {
        type: String,
        enum: ['Website', 'Referral', 'Social Media', 'Other'],
        default: 'Website',
    },
    status: {
        type: String,
        enum: ['New', 'Contacted', 'In Progress', 'Closed', 'Lost'],
        default: 'New',
    },
    notes: [
        {
            content: String,
            createdAt: {
                type: Date,
                default: Date.now,
            },
        },
    ],
    followUpDate: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Lead', LeadSchema);
