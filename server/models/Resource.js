const mongoose = require('mongoose');

const CATEGORIES = [
  "Women's Rights",
  'Government Schemes',
  'Helplines',
  'Support Organizations',
];

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [150, 'Title cannot exceed 150 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
  },
  contactNumber: {
    type: String,
    trim: true,
    validate: {
      validator: (v) => !v || /^[0-9+\-\s()]{3,20}$/.test(v),
      message: 'Contact number can only contain digits, spaces, + - ( )',
    },
  },
  websiteLink: {
    type: String,
    trim: true,
    validate: {
      validator: (v) => !v || /^https?:\/\/[^\s$.?#][^\s]*\.[^\s]{2,}$/i.test(v),
      message: 'Website link must be a valid URL starting with http:// or https://',
    },
  },
  dateAdded: { type: Date, default: Date.now }, // set automatically
});

resourceSchema.index({ title: 'text' });

module.exports = mongoose.model('Resource', resourceSchema);
module.exports.CATEGORIES = CATEGORIES;
