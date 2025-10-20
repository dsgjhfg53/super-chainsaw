const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  
  // Profile information
  firstName: {
    type: String,
    trim: true
  },
  lastName: {
    type: String,
    trim: true
  },
  avatar: String,
  bio: String,
  location: String,
  website: String,
  
  // Account status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  emailVerificationExpires: Date,
  
  // User roles and permissions
  role: {
    type: String,
    enum: ['user', 'premium', 'moderator', 'admin'],
    default: 'user'
  },
  permissions: [{
    type: String,
    enum: ['stream', 'download', 'upload', 'moderate', 'admin']
  }],
  
  // Subscription and billing
  subscription: {
    type: {
      type: String,
      enum: ['free', 'premium', 'vip'],
      default: 'free'
    },
    startDate: Date,
    endDate: Date,
    isActive: {
      type: Boolean,
      default: false
    },
    autoRenew: {
      type: Boolean,
      default: false
    }
  },
  
  // User preferences
  preferences: {
    language: {
      type: String,
      default: 'en'
    },
    defaultQuality: {
      type: String,
      enum: ['480p', '720p', '1080p', '4K'],
      default: '720p'
    },
    subtitles: {
      type: Boolean,
      default: false
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      downloads: {
        type: Boolean,
        default: true
      },
      newReleases: {
        type: Boolean,
        default: true
      }
    },
    privacy: {
      profileVisible: {
        type: Boolean,
        default: true
      },
      activityVisible: {
        type: Boolean,
        default: true
      },
      reviewsVisible: {
        type: Boolean,
        default: true
      }
    }
  },
  
  // User content and activity
  watchlist: [{
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie'
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    category: String
  }],
  
  favorites: [{
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  recentlyWatched: [{
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie'
    },
    watchedAt: {
      type: Date,
      default: Date.now
    },
    progress: {
      type: Number,
      default: 0
    }, // percentage watched
    duration: Number // total duration in seconds
  }],
  
  reviews: [{
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie'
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
  
  // Download management
  downloads: [{
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie'
    },
    quality: String,
    status: {
      type: String,
      enum: ['pending', 'downloading', 'completed', 'failed', 'cancelled'],
      default: 'pending'
    },
    progress: {
      type: Number,
      default: 0
    },
    filePath: String,
    fileSize: Number,
    downloadSpeed: Number,
    startedAt: Date,
    completedAt: Date,
    source: String
  }],
  
  // Statistics
  statistics: {
    totalWatchTime: {
      type: Number,
      default: 0
    }, // in minutes
    moviesWatched: {
      type: Number,
      default: 0
    },
    moviesDownloaded: {
      type: Number,
      default: 0
    },
    reviewsWritten: {
      type: Number,
      default: 0
    },
    likesGiven: {
      type: Number,
      default: 0
    },
    lastActive: {
      type: Date,
      default: Date.now
    }
  },
  
  // Social features
  followers: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    followedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  following: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    followedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Security and sessions
  refreshTokens: [{
    token: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    expiresAt: Date,
    userAgent: String,
    ipAddress: String
  }],
  
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Date,
  
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes for performance
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
userSchema.index({ role: 1 });
userSchema.index({ 'subscription.type': 1 });
userSchema.index({ createdAt: -1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName || ''} ${this.lastName || ''}`.trim() || this.username;
});

// Virtual for isLocked
userSchema.virtual('isLocked').get(function() {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// Pre-save middleware
userSchema.pre('save', async function(next) {
  this.updatedAt = new Date();
  
  // Hash password if modified
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  }
  
  // Set permissions based on role
  if (this.isModified('role')) {
    switch (this.role) {
      case 'admin':
        this.permissions = ['stream', 'download', 'upload', 'moderate', 'admin'];
        break;
      case 'moderator':
        this.permissions = ['stream', 'download', 'upload', 'moderate'];
        break;
      case 'premium':
        this.permissions = ['stream', 'download', 'upload'];
        break;
      default:
        this.permissions = ['stream'];
    }
  }
  
  next();
});

// Instance methods
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.incLoginAttempts = function() {
  // If we have a previous lock that has expired, restart at 1
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({
      $set: { loginAttempts: 1 },
      $unset: { lockUntil: 1 }
    });
  }
  
  const updates = { $inc: { loginAttempts: 1 } };
  
  // Lock account after 5 failed attempts for 2 hours
  if (this.loginAttempts + 1 >= 5 && !this.isLocked) {
    updates.$set = { lockUntil: Date.now() + 2 * 60 * 60 * 1000 }; // 2 hours
  }
  
  return this.updateOne(updates);
};

userSchema.methods.resetLoginAttempts = function() {
  return this.updateOne({
    $set: { loginAttempts: 0 },
    $unset: { lockUntil: 1 }
  });
};

userSchema.methods.addToWatchlist = function(movieId, category = 'general') {
  const exists = this.watchlist.find(item => item.movie.toString() === movieId);
  if (!exists) {
    this.watchlist.push({ movie: movieId, category });
    return this.save();
  }
  return Promise.resolve(this);
};

userSchema.methods.removeFromWatchlist = function(movieId) {
  this.watchlist = this.watchlist.filter(item => item.movie.toString() !== movieId);
  return this.save();
};

userSchema.methods.addToRecentlyWatched = function(movieId, progress = 0, duration = 0) {
  // Remove if already exists
  this.recentlyWatched = this.recentlyWatched.filter(
    item => item.movie.toString() !== movieId
  );
  
  // Add to beginning
  this.recentlyWatched.unshift({
    movie: movieId,
    progress,
    duration,
    watchedAt: new Date()
  });
  
  // Keep only last 50
  this.recentlyWatched = this.recentlyWatched.slice(0, 50);
  
  return this.save();
};

// Static methods
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

userSchema.statics.findByUsername = function(username) {
  return this.findOne({ username: new RegExp(`^${username}$`, 'i') });
};

userSchema.statics.getUserStats = function(userId) {
  return this.aggregate([
    { $match: { _id: mongoose.Types.ObjectId(userId) } },
    {
      $project: {
        totalWatchTime: '$statistics.totalWatchTime',
        moviesWatched: '$statistics.moviesWatched',
        moviesDownloaded: '$statistics.moviesDownloaded',
        reviewsWritten: '$statistics.reviewsWritten',
        watchlistCount: { $size: '$watchlist' },
        favoritesCount: { $size: '$favorites' },
        followersCount: { $size: '$followers' },
        followingCount: { $size: '$following' }
      }
    }
  ]);
};

module.exports = mongoose.model('User', userSchema);