const mongoose = require('mongoose');
const Lead = require('./models/Lead');
const dotenv = require('dotenv');

dotenv.config();

const seedLeads = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const count = await Lead.countDocuments();
        if (count > 0) {
            console.log('Leads already exist');
            process.exit();
        }

        const dummyLeads = [
            { name: 'John Doe', email: 'john@example.com', phone: '1234567890', source: 'Website', status: 'New' },
            { name: 'Jane Smith', email: 'jane@business.com', phone: '0987654321', source: 'Referral', status: 'Contacted' },
            { name: 'Alice Johnson', email: 'alice@corp.com', phone: '5551234567', source: 'Social Media', status: 'In Progress' },
            { name: 'Bob Brown', email: 'bob@tech.com', phone: '5559876543', source: 'Website', status: 'Closed' }
        ];

        await Lead.insertMany(dummyLeads);
        console.log('Dummy leads created successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedLeads();
