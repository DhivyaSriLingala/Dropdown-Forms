const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

// Replace 'your_mongodb_uri' with your actual MongoDB connection string
mongoose.connect('mongodb://localhost:27017/DataForm', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

const DataModel = mongoose.model('Data', {
  firstName: String,
  lastName: String,
  mobileNumber: String,
  email: String,
  countryName: String,
  stateName: String,
  city: String,
});

app.post('/api/saveData', (req, res) => {
  const { firstName, lastName, mobileNumber, email, countryName, stateName, city } = req.body;

  // Check if user already exists based on unique fields (e.g., email and mobile number)
  DataModel.findOne({ $or: [{ email }, { mobileNumber }] })
    .then(existingUser => {
      if (existingUser) {
        // User already exists, send a message
        res.status(409).json({ error: 'User already exists' });
      } else {
        // Save the new user data to MongoDB
        const newData = new DataModel({
          firstName,
          lastName,
          mobileNumber,
          email,
          countryName,
          stateName,
          city,
        });

        newData.save()
          .then(() => {
            res.status(200).json({ message: 'Data saved successfully' });
          })
          .catch((err) => {
            console.error('Error saving data:', err);
            res.status(500).json({ error: 'Failed to save data' });
          });
      }
    })
    .catch((err) => {
      console.error('Error checking for existing user:', err);
      res.status(500).json({ error: 'Failed to check for existing user' });
    });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});