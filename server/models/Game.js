import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true, // ISO 3166-1 alpha-3 code or Country Name
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    // required: true, // Image is now optional
  },
  imagePublicId: {
    type: String,
  },
  developer: {
    type: String,
    required: true,
  },
  releaseDate: {
    type: String, // String to allow just year or full date
  },
}, {
  timestamps: true,
});

const Game = mongoose.model('Game', gameSchema);

export default Game;
