const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  originalTitle: {
    type: String,
    trim: true
  },
  year: {
    type: Number,
    required: true,
    index: true
  },
  releaseDate: {
    type: Date,
    index: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  genres: [{
    type: String,
    index: true
  }],
  director: {
    type: String,
    index: true
  },
  writers: [String],
  cast: [{
    name: String,
    character: String,
    image: String
  }],
  synopsis: {
    type: String,
    required: true
  },
  storyline: String,
  keywords: [String],
  tags: [String],
  
  // Ratings and reviews
  imdbRating: {
    type: Number,
    min: 0,
    max: 10,
    index: true
  },
  imdbVotes: Number,
  metacriticRating: Number,
  rottenTomatoesRating: Number,
  userRating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  
  // Media assets
  poster: {
    type: String,
    required: true
  },
  backdrop: String,
  screenshots: [String],
  trailer: String,
  
  // Technical details
  language: {
    type: String,
    default: 'English'
  },
  languages: [String],
  subtitles: [String],
  country: String,
  
  // Streaming and download information
  streamingLinks: [{
    server: String,
    url: String,
    quality: String,
    type: String, // 'embed', 'm3u8', 'mp4'
    status: {
      type: String,
      enum: ['active', 'inactive', 'broken'],
      default: 'active'
    },
    lastChecked: Date,
    priority: {
      type: Number,
      default: 1
    }
  }],
  
  downloadLinks: {
    '480p': [{
      source: String,
      url: String,
      size: String,
      type: String, // 'direct', 'torrent', 'magnet'
      status: {
        type: String,
        enum: ['active', 'inactive', 'broken'],
        default: 'active'
      },
      lastChecked: Date
    }],
    '720p': [{
      source: String,
      url: String,
      size: String,
      type: String,
      status: {
        type: String,
        enum: ['active', 'inactive', 'broken'],
        default: 'active'
      },
      lastChecked: Date
    }],
    '1080p': [{
      source: String,
      url: String,
      size: String,
      type: String,
      status: {
        type: String,
        enum: ['active', 'inactive', 'broken'],
        default: 'active'
      },
      lastChecked: Date
    }],
    '4K': [{
      source: String,
      url: String,
      size: String,
      type: String,
      status: {
        type: String,
        enum: ['active', 'inactive', 'broken'],
        default: 'active'
      },
      lastChecked: Date
    }]
  },
  
  // Statistics and metadata
  views: {
    type: Number,
    default: 0
  },
  downloads: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  
  // Status and visibility
  status: {
    type: String,
    enum: ['published', 'draft', 'archived'],
    default: 'published',
    index: true
  },
  featured: {
    type: Boolean,
    default: false,
    index: true
  },
  trending: {
    type: Boolean,
    default: false,
    index: true
  },
  
  // SEO and metadata
  slug: {
    type: String,
    unique: true,
    index: true
  },
  metaTitle: String,
  metaDescription: String,
  metaKeywords: [String],
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  
  // Additional features
  awards: [{
    name: String,
    year: Number,
    category: String,
    outcome: String
  }],
  budget: Number,
  revenue: Number,
  ageRating: String,
  contentRating: String,
  
  // User-generated content
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    review: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Comments and discussions
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    replies: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      comment: String,
      createdAt: {
        type: Date,
        default: Date.now
      }
    }]
  }]
});

// Indexes for search performance
movieSchema.index({ title: 'text', synopsis: 'text', keywords: 'text' });
movieSchema.index({ genres: 1, year: -1 });
movieSchema.index({ imdbRating: -1 });
movieSchema.index({ views: -1 });
movieSchema.index({ createdAt: -1 });

// Pre-save middleware
movieSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Generate slug if not provided
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  
  next();
});

// Instance methods
movieSchema.methods.getAverageRating = function() {
  if (this.reviews.length === 0) return 0;
  const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
  return (sum / this.reviews.length).toFixed(1);
};

movieSchema.methods.getAvailableQualities = function() {
  const qualities = [];
  Object.keys(this.downloadLinks).forEach(quality => {
    if (this.downloadLinks[quality].length > 0) {
      qualities.push(quality);
    }
  });
  return qualities;
};

movieSchema.methods.getWorkingStreamingLinks = function() {
  return this.streamingLinks.filter(link => link.status === 'active');
};

// Static methods
movieSchema.statics.findByGenre = function(genre, limit = 20) {
  return this.find({ genres: genre, status: 'published' })
    .sort({ imdbRating: -1 })
    .limit(limit);
};

movieSchema.statics.findTrending = function(limit = 20) {
  return this.find({ trending: true, status: 'published' })
    .sort({ views: -1 })
    .limit(limit);
};

movieSchema.statics.searchMovies = function(query, options = {}) {
  const searchQuery = {
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { synopsis: { $regex: query, $options: 'i' } },
      { keywords: { $in: [new RegExp(query, 'i')] } }
    ],
    status: 'published'
  };

  if (options.genres) {
    searchQuery.genres = { $in: options.genres };
  }

  if (options.year) {
    searchQuery.year = options.year;
  }

  if (options.rating) {
    searchQuery.imdbRating = { $gte: options.rating };
  }

  return this.find(searchQuery)
    .sort(options.sort || { imdbRating: -1 })
    .limit(options.limit || 20)
    .skip(options.skip || 0);
};

module.exports = mongoose.model('Movie', movieSchema);