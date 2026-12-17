// Run:  npm run seed   (replaces all resources with the 8 samples below)
require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('../models/Resource');

const samples = [
  {
    title: 'Protection of Women from Domestic Violence Act, 2005',
    category: "Women's Rights",
    description:
      'A civil law that protects women from physical, emotional, sexual, verbal and economic abuse at home. A woman can seek protection orders, a right to stay in the shared household, monetary relief and custody of children through a Magistrate.',
    websiteLink: 'https://wcd.nic.in',
  },
  {
    title: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
    category: "Women's Rights",
    description:
      'Requires every workplace with 10 or more employees to set up an Internal Committee to receive and resolve sexual harassment complaints. Complaints should generally be filed within three months of the incident.',
    websiteLink: 'https://wcd.nic.in',
  },
  {
    title: 'Sukanya Samriddhi Yojana',
    category: 'Government Schemes',
    description:
      'A small savings scheme for the girl child. A parent or guardian can open an account for a girl below 10 years of age at a post office or authorised bank and earn government-set interest with tax benefits.',
    websiteLink: 'https://www.indiapost.gov.in',
  },
  {
    title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    category: 'Government Schemes',
    description:
      'A maternity benefit programme that gives cash support to pregnant and lactating women for their first living child, helping with nutrition and rest before and after delivery. Apply through the nearest Anganwadi centre.',
    websiteLink: 'https://wcd.nic.in',
  },
  {
    title: 'Women Helpline 181',
    category: 'Helplines',
    description:
      'A 24x7 toll-free helpline for women affected by violence. It offers emergency response, counselling, and information about services such as police, legal aid, shelter and medical help.',
    contactNumber: '181',
  },
  {
    title: 'Emergency Response Support System 112',
    category: 'Helplines',
    description:
      'The single national emergency number for police, fire and ambulance. Call 112 whenever you or someone near you is in immediate danger and needs urgent help.',
    contactNumber: '112',
  },
  {
    title: 'National Commission for Women (NCW)',
    category: 'Support Organizations',
    description:
      'A statutory body that reviews laws affecting women, takes up complaints of rights violations and atrocities, and advises the government. Complaints can be filed online or by post.',
    contactNumber: '7827170170',
    websiteLink: 'https://ncw.nic.in',
  },
  {
    title: 'Jagori',
    category: 'Support Organizations',
    description:
      'A Delhi-based women\u2019s training, resource and advocacy organisation working on safety in public spaces, violence against women and gender awareness through training and community programmes.',
    websiteLink: 'https://www.jagori.org',
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Resource.deleteMany({});
    await Resource.insertMany(samples);
    console.log(`Seeded ${samples.length} resources`);
  } catch (err) {
    console.error('Failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
