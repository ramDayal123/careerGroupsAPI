
const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({

  hero: {
    eyebrow: { type: String, default: 'GET TO KNOW US' },
    heading: { type: String, default: '' },
    highlightText: { type: String, default: '' },
    description: { type: String, default: '' },
    image: { type: String, default: '' },

    buttonText: { type: String, default: '' },
    buttonLink: { type: String, default: '' },

    secondButtonText: { type: String, default: '' },
    secondButtonLink: { type: String, default: '' },

    directorName: { type: String, default: '' },
    directorDesignation: { type: String, default: '' },
    directorImage: { type: String, default: '' }
  },

  missionVision: {
    eyebrow: { type: String, default: 'OUR PURPOSE' },
    heading: { type: String, default: '' },
    description: { type: String, default: '' },

    missionTitle: { type: String, default: '' },
    missionDescription: { type: String, default: '' },
    missionIcon: { type: String, default: 'book-open' },

    visionTitle: { type: String, default: '' },
    visionDescription: { type: String, default: '' },
    visionIcon: { type: String, default: 'eye' }
  },

  approach: {
    eyebrow: { type: String, default: 'HOW WE HELP YOU LEARN' },
    heading: { type: String, default: '' },
    highlightText: { type: String, default: '' },
    description: { type: String, default: '' },
    image: { type: String, default: '' },

    buttonText: { type: String, default: '' },
    buttonLink: { type: String, default: '' },

    points: {
      type: [String],
      default: []
    }
  },

  values: {
    eyebrow: { type: String, default: 'WHAT MAKES US US' },
    heading: { type: String, default: '' },
    highlightText: { type: String, default: '' },
    description: { type: String, default: '' },

    items: [{
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      icon: { type: String, default: 'star' }
    }]
  },

  isPublished: {
    type: Boolean,
    default: false
  }

}, {
  timestamps: true,
  minimize: false
});

module.exports = mongoose.model('About', aboutSchema);
