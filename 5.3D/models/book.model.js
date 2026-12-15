const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      cast: false,      // no auto-convert
      required: [true, 'id is required'],
      unique: true,     // no two books with the same id
      immutable: true,  // id cannot be changed
      match: [/^b\d{1,15}$/, "regex for b1, b2, b3 ..."]
    },
    title: {
      type: String,
      cast: false,
      required: [true, 'title is required'],
      trim: true,
      maxlength: [200, 'title must be <= 200 characters']
    },
    author: {
      type: String,
      cast: false,
      required: [true, 'author is required'],
      trim: true,
      minlength: [2, 'must be at least 2 characters'],
      maxlength: [100, 'must be 100 characters or less']
    },
    year: {
      type: Number,
      cast: false,
      required: [true, 'year is required'],
      min: [1450, 'year must be 1450 or later'],
      validate: [
        { validator: Number.isInteger, message: 'year must be a whole number' },
        { validator: (v) => v <= new Date().getFullYear(), message: 'year cannot be in the future' }
      ]
    },
    genre: {
      type: String,
      cast: false,
      required: [true, 'genre is required'],
      trim: true,
      minlength: [3, 'must be at least 3 characters'],
      maxlength: [50, 'must be 50 characters or less']
    },
    summary: {
      type: String,
      cast: false,
      required: [true, 'summary is required'],
      trim: true,
      minlength: [10, 'must be at least 10 characters'],
      maxlength: [2000, 'must be 2000 characters or less']
    },
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: [true, 'price is required'],
      get: (v) => (v ? v.toString() : v),
      validate: {
        validator: (v) => {
          const n = Number(v.toString());
          return n >= 0.01 && n <= 1000;
        },
        message: 'price must be between 0.01 and 1000 AUD'
      }
    }
  },
  {
    id: false,
    strict: 'throw',
    toJSON: {
      getters: true,
      transform: (_doc, ret) => {
        delete ret._id; // hiding database fields
        delete ret.__v;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model('Book', bookSchema);