import mongoose from 'mongoose';

const podcastSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  audioUrl: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: '',
  },
  publicId: {
    type: String,
  },
  imagePublicId: {
    type: String,
  },
}, {
  timestamps: true,
});

const Podcast = mongoose.model('Podcast', podcastSchema);

export default Podcast;
