const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const { body, validationResult } = require('express-validator');
const logger = require('../utils/logger');

// Get all movies with pagination and filtering
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    const { genre, year, rating, quality, search, sort } = req.query;
    
    // Build filter object
    let filter = { status: 'published' };
    
    if (genre && genre !== 'all') {
      filter.genres = { $in: [genre] };
    }
    
    if (year && year !== 'all') {
      filter.year = parseInt(year);
    }
    
    if (rating && rating !== 'all') {
      filter.imdbRating = { $gte: parseFloat(rating) };
    }
    
    if (quality && quality !== 'all') {
      filter[`downloadLinks.${quality}`] = { $exists: true, $ne: [] };
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { synopsis: { $regex: search, $options: 'i' } },
        { keywords: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    // Build sort object
    let sortObj = { createdAt: -1 };
    if (sort) {
      switch (sort) {
        case 'rating':
          sortObj = { imdbRating: -1 };
          break;
        case 'year':
          sortObj = { year: -1 };
          break;
        case 'views':
          sortObj = { views: -1 };
          break;
        case 'title':
          sortObj = { title: 1 };
          break;
        case 'recent':
        default:
          sortObj = { createdAt: -1 };
          break;
      }
    }
    
    // Execute queries
    const movies = await Movie.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    const total = await Movie.countDocuments(filter);
    
    res.json({
      success: true,
      data: movies,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    logger.error('Error fetching movies:', error);
    next(error);
  }
});

// Get featured movies
router.get('/featured', async (req, res, next) => {
  try {
    const movies = await Movie.find({ featured: true, status: 'published' })
      .sort({ createdAt: -1 })
      .limit(10)
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    res.json({
      success: true,
      data: movies
    });
  } catch (error) {
    logger.error('Error fetching featured movies:', error);
    next(error);
  }
});

// Get trending movies
router.get('/trending', async (req, res, next) => {
  try {
    const movies = await Movie.find({ trending: true, status: 'published' })
      .sort({ views: -1 })
      .limit(10)
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    res.json({
      success: true,
      data: movies
    });
  } catch (error) {
    logger.error('Error fetching trending movies:', error);
    next(error);
  }
});

// Get movies by genre
router.get('/genre/:genre', async (req, res, next) => {
  try {
    const { genre } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    const movies = await Movie.find({ 
      genres: { $in: [genre] }, 
      status: 'published' 
    })
      .sort({ imdbRating: -1 })
      .skip(skip)
      .limit(limit)
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    const total = await Movie.countDocuments({ 
      genres: { $in: [genre] }, 
      status: 'published' 
    });
    
    res.json({
      success: true,
      data: movies,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    logger.error('Error fetching movies by genre:', error);
    next(error);
  }
});

// Search movies
router.get('/search', async (req, res, next) => {
  try {
    const { q, genre, year, rating, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;
    
    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters long'
      });
    }
    
    let filter = { 
      status: 'published',
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { synopsis: { $regex: q, $options: 'i' } },
        { keywords: { $in: [new RegExp(q, 'i')] } }
      ]
    };
    
    if (genre && genre !== 'all') {
      filter.genres = { $in: [genre] };
    }
    
    if (year && year !== 'all') {
      filter.year = parseInt(year);
    }
    
    if (rating && rating !== 'all') {
      filter.imdbRating = { $gte: parseFloat(rating) };
    }
    
    const movies = await Movie.find(filter)
      .sort({ imdbRating: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    const total = await Movie.countDocuments(filter);
    
    res.json({
      success: true,
      data: movies,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    logger.error('Error searching movies:', error);
    next(error);
  }
});

// Get single movie details
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id)
      .populate('reviews.user', 'username avatar')
      .populate('comments.user', 'username avatar');
    
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    // Increment view count
    movie.views += 1;
    await movie.save();
    
    res.json({
      success: true,
      data: movie
    });
  } catch (error) {
    logger.error('Error fetching movie details:', error);
    next(error);
  }
});

// Get streaming links for a movie
router.get('/:id/stream', auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id)
      .select('streamingLinks title');
    
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    // Filter active streaming links
    const activeLinks = movie.streamingLinks.filter(link => link.status === 'active');
    
    res.json({
      success: true,
      data: {
        movieId: id,
        title: movie.title,
        streamingLinks: activeLinks
      }
    });
  } catch (error) {
    logger.error('Error fetching streaming links:', error);
    next(error);
  }
});

// Get download links for a movie
router.get('/:id/download', auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id)
      .select('downloadLinks title');
    
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    // Filter active download links
    const activeDownloads = {};
    Object.keys(movie.downloadLinks).forEach(quality => {
      activeDownloads[quality] = movie.downloadLinks[quality].filter(
        link => link.status === 'active'
      );
    });
    
    res.json({
      success: true,
      data: {
        movieId: id,
        title: movie.title,
        downloadLinks: activeDownloads
      }
    });
  } catch (error) {
    logger.error('Error fetching download links:', error);
    next(error);
  }
});

// Rate a movie
router.post('/:id/rate', auth, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review').optional().isLength({ max: 1000 }).withMessage('Review must be less than 1000 characters')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }
    
    const { id } = req.params;
    const { rating, review } = req.body;
    const userId = req.user.id;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id);
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    // Check if user already reviewed this movie
    const existingReview = movie.reviews.find(r => r.user.toString() === userId);
    
    if (existingReview) {
      // Update existing review
      existingReview.rating = rating;
      existingReview.review = review || '';
      existingReview.createdAt = new Date();
    } else {
      // Add new review
      movie.reviews.push({
        user: userId,
        rating,
        review: review || ''
      });
    }
    
    // Update movie's average rating
    const totalRating = movie.reviews.reduce((sum, review) => sum + review.rating, 0);
    movie.userRating.average = totalRating / movie.reviews.length;
    movie.userRating.count = movie.reviews.length;
    
    await movie.save();
    
    res.json({
      success: true,
      message: 'Rating submitted successfully',
      data: {
        averageRating: movie.userRating.average,
        totalReviews: movie.userRating.count
      }
    });
  } catch (error) {
    logger.error('Error rating movie:', error);
    next(error);
  }
});

// Add comment to movie
router.post('/:id/comment', auth, [
  body('comment').isLength({ min: 1, max: 500 }).withMessage('Comment must be between 1 and 500 characters')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }
    
    const { id } = req.params;
    const { comment } = req.body;
    const userId = req.user.id;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id);
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    movie.comments.push({
      user: userId,
      comment
    });
    
    await movie.save();
    
    // Populate user info for the response
    const populatedMovie = await Movie.findById(id)
      .populate('comments.user', 'username avatar');
    
    const newComment = populatedMovie.comments[populatedMovie.comments.length - 1];
    
    res.json({
      success: true,
      message: 'Comment added successfully',
      data: newComment
    });
  } catch (error) {
    logger.error('Error adding comment:', error);
    next(error);
  }
});

// Get movie suggestions
router.get('/:id/suggestions', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID format'
      });
    }
    
    const movie = await Movie.findById(id);
    if (!movie || movie.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }
    
    // Find similar movies based on genres and rating
    const suggestions = await Movie.find({
      _id: { $ne: movie._id },
      genres: { $in: movie.genres },
      status: 'published',
      imdbRating: { $gte: movie.imdbRating - 1 }
    })
      .sort({ imdbRating: -1 })
      .limit(8)
      .select('-streamingLinks -downloadLinks -reviews -comments')
      .lean();
    
    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    logger.error('Error fetching movie suggestions:', error);
    next(error);
  }
});

// Get movie genres
router.get('/genres/list', async (req, res, next) => {
  try {
    const genres = await Movie.distinct('genres', { status: 'published' });
    
    res.json({
      success: true,
      data: genres.sort()
    });
  } catch (error) {
    logger.error('Error fetching genres:', error);
    next(error);
  }
});

// Get movie years
router.get('/years/list', async (req, res, next) => {
  try {
    const years = await Movie.distinct('year', { status: 'published' });
    
    res.json({
      success: true,
      data: years.sort((a, b) => b - a)
    });
  } catch (error) {
    logger.error('Error fetching years:', error);
    next(error);
  }
});

module.exports = router;