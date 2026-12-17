// Run once:  npm run create-admin   (reads ADMIN_* values from .env)
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() })) {
      console.log('Admin already exists. Nothing to do.');
    } else {
      await Admin.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
      console.log(`Admin created: ${ADMIN_EMAIL}`);
    }
  } catch (err) {
    console.error('Failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
