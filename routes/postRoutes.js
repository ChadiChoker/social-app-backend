const express = require('express');
const PostController = require('../controllers/PostController')
const authenticateJWT = require('../middlewares/authenticateJWT');

const router = express.Router();

router.post('/post', authenticateJWT, PostController.postContent);
router.get('/posts', authenticateJWT, PostController.getPosts);
router.get('/post/:id', authenticateJWT, PostController.getPostsById);
router.get('/my-posts', authenticateJWT, PostController.getMyPosts);
router.delete('/post/:id', authenticateJWT, PostController.deletePost);
router.post('/comments/:postId', authenticateJWT, PostController.add_Comment);
router.get('/comments', authenticateJWT, PostController.getComments);
router.get('/comments/:postId', authenticateJWT, PostController.getCommentsById);
router.post('/like/:postId', authenticateJWT, PostController.like);
router.get('/likes/:postId', authenticateJWT, PostController.getLikesById);
router.get('/likes', authenticateJWT, PostController.getLikes);
router.post('/reply/:commentId', authenticateJWT, PostController.add_reply);

module.exports = router;