const express = require("express");
const router = express.Router({mergeParams:true});   // comment issues(id not passing in reviews)
const wrapAsync = require("../utils/wrapAsync.js");
const {validationReview} = require("../middleware.js");
const isLoggedIn = require("../middleware.js");
const {isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");
const Review = require("../models/review.js"); 
const Listing = require("../models/listing.js"); 

//Add new review route
router.post("/",isLoggedIn, validationReview,wrapAsync(reviewController.createReview));

//Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.deleteReview));


module.exports = router;