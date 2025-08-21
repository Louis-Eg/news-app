const Comment = require("../models/Comment");
const Post = require("../models/Post");
const User = require("../models/User");

class CommentController {
  static async createComment(req, res) {
    const { content, postId, reply, replyto, authorId } = req.body;
    try {
      if (!content || !postId || !authorId)
        return res
          .status(400)
          .json({ error: "content, authorId and postId are required" });
      if (reply) {
        const comment = await Comment.findById(replyto);
        if (!comment) {
          return res.status(404).json({ error: "Comment not found" });
        }
      }
      const comment = await Comments({
        content,
        authorId,
        postId,
        reply,
        replyto,
      });
      return res.json(comment);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
  
  static async getAllComments(req, res) {
    try {
      const comments = await Comment.find();
      return res.json(comments);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  static async deleteComment(req, res) {
    const { id } = req.params;
    try {
      const comment = await Comment.findByIdAndDelete(id);
      if (!comment) {
        return res.status(404).json({ error: "Comment not found" });
      }
      return res.json({ message: "Comment deleted successfully" });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
  
}

module.exports = CommentController;
