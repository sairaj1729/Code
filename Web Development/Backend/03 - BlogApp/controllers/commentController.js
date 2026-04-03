// import models
const Post = require('../models/postModel'); 
const Comment = require('../models/commentModel'); 

// business logic
exports.createComment = async (req, res) => {
    try {
        // fetch data from req
        const { post, user, body } = req.body;

        // create comment object
        const comment = new Comment({
            post,
            user,
            body
        });

        // save into the database
        const savedComment = await comment.save();

        // find the post by id, add the new comment to its comments array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $push: { comments: savedComment._id } },
            { new: true }
        )
        .populate("comments") // populate the comments array with comment documents
        .exec();

        // response
        res.status(200).json({
            post: updatedPost
        });

    } catch (error) {
        console.error("Error in createComment:", error); // Log the error for debugging
        res.status(500).json({
            error: "Error while creating comment"
        });
    }
};
