const Post = require('../models/Post')
const Category = require('../models/Category')
const User = require('../models/User')
const mongoose = require('mongoose')


class PostController {
    static async CreatePost(req, res) {
        const { category, title, description, content } = req.body
        const authorId = req.user.id;

        const image = req.file ? req?.file?.path : "image.jpg";
        try {
            if (!authorId || !category || !title || !description || !content || !image)
                return res.status(400).json({ error: 'All fields are required' })
            const post = new Post({
                authorId,
                category,
                title,
                description,
                content,
                image
            })
            await post.save()
            // post.populate('authorId', 'name email').populate('category', 'name')

            res.json({ message: 'Post creeated successfully', post })
        }
        catch (err) {
            res.status(500).json({ error: err.message })
        }
    }
    static async GetAllPosts(req, res) {
        const { category, title, authorId } = req.query;

        try {
            let filter = {};

            // Search by title (string)
            if (title) {
                filter.title = { $regex: title, $options: 'i' };
            }

            // Handle authorId (ObjectId or name)
            if (authorId) {
                if (mongoose.Types.ObjectId.isValid(authorId)) {
                    filter.authorId = authorId;
                } else {
                    const authorDoc = await User.findOne({
                        $or: [
                            { firstName: { $regex: authorId, $options: 'i' } },
                            { lastName: { $regex: authorId, $options: 'i' } }
                        ]
                    });

                    if (authorDoc) {
                        filter.authorId = authorDoc._id;
                    } else {
                        return res.status(200).json({ message: 'No posts found', posts: [] });
                    }
                }
            }

            // Handle category (ObjectId or name)
            if (category) {
                if (mongoose.Types.ObjectId.isValid(category)) {
                    filter.category = category;
                } else {
                    const categoryDoc = await Category.findOne({
                        name: { $regex: category, $options: 'i' }
                    });

                    if (categoryDoc) {
                        filter.category = categoryDoc._id;
                    } else {
                        return res.status(200).json({ message: 'No posts found', posts: [] });
                    }
                }
            }

            const posts = await Post.find(filter)
                .populate('authorId', 'firstName lastName email')
                .populate('category');

            return res.status(200).json({
                message: 'Posts fetched successfully',
                posts
            });

        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }

    static async GetPostByFilter(req, res) {
        const { category, title, authorId } = req.query;
        if (!category && !title && !authorId)
            return res.status(400).json({ error: 'At least one filter is required' })
        if (authorId) {
            if (!mongoose.Types.ObjectId.isValid(authorId))
                return res.status(400).json({ error: 'Invalid authorId' })
        }
        try {
            const posts = await Post.find({
                $or: [
                    { category: { $regex: category, $options: 'i' } },
                    { title: { $regex: title, $options: 'i' } },
                    { authorId }
                ]
            }).populate('authorId', 'firstName lastName email').populate('category');
            return res.status(200).json({ message: 'Posts fetched successfully', posts });
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }


}

module.exports = PostController;