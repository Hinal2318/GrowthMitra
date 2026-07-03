require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Festival = require('../models/Festival');
const connectDB = require('../config/db');

const festivals = [
  {
    name: 'Diwali',
    date: new Date('2026-11-08'),
    category: 'National',
    suggestedProducts: ['Diyas', 'Sweets', 'Lights', 'Gifts'],
    region: 'Pan India',
  },
  {
    name: 'Holi',
    date: new Date('2027-03-22'),
    category: 'National',
    suggestedProducts: ['Colors', 'Water Guns', 'Sweets', 'White Clothes'],
    region: 'Pan India',
  },
  {
    name: 'Navratri',
    date: new Date('2026-10-10'),
    category: 'Religious',
    suggestedProducts: ['Traditional Clothes', 'Dandiya Sticks', 'Puja Thali'],
    region: 'West/Pan India',
  },
  {
    name: 'Eid al-Fitr',
    date: new Date('2026-03-20'),
    category: 'Religious',
    suggestedProducts: ['Dates', 'Sweets', 'New Clothes', 'Perfumes'],
    region: 'Pan India',
  },
  {
    name: 'Christmas',
    date: new Date('2026-12-25'),
    category: 'Religious',
    suggestedProducts: ['Cakes', 'Decorations', 'Gifts', 'Trees'],
    region: 'Pan India',
  },
  {
    name: 'Ganesh Chaturthi',
    date: new Date('2026-09-14'),
    category: 'Religious',
    suggestedProducts: ['Idols', 'Modak', 'Decorations', 'Flowers'],
    region: 'Maharashtra/Pan India',
  },
  {
    name: 'Makar Sankranti',
    date: new Date('2027-01-14'),
    category: 'Harvest',
    suggestedProducts: ['Kites', 'Sesame Sweets', 'Jaggery'],
    region: 'Pan India',
  },
  {
    name: 'Durga Puja',
    date: new Date('2026-10-18'),
    category: 'Religious',
    suggestedProducts: ['New Clothes', 'Sweets', 'Decorations'],
    region: 'East India',
  },
  {
    name: 'Raksha Bandhan',
    date: new Date('2026-08-28'),
    category: 'Cultural',
    suggestedProducts: ['Rakhis', 'Chocolates', 'Gifts', 'Sweets'],
    region: 'Pan India',
  },
  {
    name: 'Onam',
    date: new Date('2026-08-27'),
    category: 'Harvest',
    suggestedProducts: ['Traditional Clothes', 'Flowers', 'Spices'],
    region: 'Kerala',
  }
];

const importData = async () => {
  try {
    // If run from /data, path is ../.env, else if from /server, path is .env
    require('dotenv').config({ path: __dirname + '/../.env' });
    await connectDB();

    await Festival.deleteMany(); // Clear existing festivals
    
    await Festival.insertMany(festivals);
    console.log('Festivals imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
