const { User, Comment, Post, Like, Reply } = require('../models/associations')


     async function postContent(req, res) {
        const {content} = req.body;

        const {id: userId, name, email} = req.user; 
    
        if (!content) {
            return res.status(400).json({error: 'Fill the content'});
        }
    
        try {
            const newPost = await Post.create({
                userId,
                name,
                email,
                content
            });
            return res.status(201).json({message: 'You posted a content', post: newPost});
            
        }catch (error) {
            console.log('Error posting content');
            res.status(500).json({error: 'Error creating post'});
        }
    };

     async function getPosts(req, res) {
        try {
            const posts = await Post.findAll({
                include: [
                    {
                        model: Comment,
                        attributes: ['id', 'content', 'createdAt'],
                        include: [
                            {
                                model: User,
                                attributes: ['name']
                            },
                            {
                                model: Reply,
                                attributes: ['id', 'content', 'createdAt'],
                                include: [
                                    {
                                        model: User,
                                        attributes: ['name']
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        model: Like,
                        attributes: ['id'],
                        include: [
                            {
                                model: User,
                                attributes: ['name']
                            }
                        ]
                    }
                ],
            });
    
            const postsWithLikeCount = await Promise.all(posts.map(async (post) => {
                const likeCount = await Like.count({ where: { postId: post.id } });
                return {
                    ...post.toJSON(),
                    likeCount,
                };
            }));
    
            return res.status(200).json(postsWithLikeCount);
    
        } catch (error) {
            console.log('Error fetching posts', error);
            return res.status(500).json({ error: 'Error fetching posts' });
        }
    };

     async function getPostsById(req, res) {
        const postId = req.params.id;

        try {
            const post = await Post.findOne({
                where: {id: postId},
                include:[
                    {
                        model: Comment,
                        attributes: ['id', 'content', 'createdAt'],
                        include: [
                            {
                                model: User,
                                attributes: ['name']
                            }
                        ]
                    },
                    {
                        model: Like,
                        attributes: ['id'],
                        include: [
                            {
                                model: User,
                                attributes: ['name']
                            }
                        ]
                    }
                ],
            });

            if (!post){
                return res.status(404).json('post not found');
            }

            const likeCount = await Like.count({ where: { postId: post.id } });

            const postWithLikeCount = {
                ...post.toJSON(),
                likeCount, 
            };
            
            return res.status(200).json(postWithLikeCount);
           
        } catch (error) {
            console.log('error finding the post', error);
            return res.status(500).json({error: 'error finding the post' })
        }
    };

     async function getMyPosts(req, res) {
        const userId = req.user.id;

        try {
            const posts = await Post.findAll({where: {userId}});
    
            if (posts.length === 0) {
                return res.status(404).json({ message: 'No posts found' });
            }
            return res.json(posts);
        } catch (error) {
            console.log('Error fetching posts', error);
            return res.status(500).json({ error: 'Error fetching posts' });
        }
    };

     async function deletePost(req, res) {
        const postId = req.params.id;
        const userId = req.user.id; 

        try {
            const post = await Post.findOne({ where: {id: postId, userId}});

            if (!post) {
                return res.status(404).json({error: 'Post not found'});
            }

            await Post.destroy({where: {id: postId, userId}});
            return res.status(200).json({message: 'Post deleted succefully'});

        } catch (error) {
            console.log('Error deleting post', error);
            return res.status(500).json({error: 'Error deleting post'})
      }
    };

     async function add_Comment(req, res) {
        const { postId } = req.params;
        const { content } = req.body;
        const userId = req.user.id;
        const userName = req.user.name;
    
        if (!content) {
        return res.status(400).json({ error: 'Content is required' });
        }
    
        try {
        const newComment = await Comment.create({ postId, userId, content, name: userName });
        return res.status(201).json({ message: 'Comment Created successfully', comment: newComment });
        } catch (error) {
        console.log('Error creating comment', error);
        return res.status(500).json({ error: 'Error creating comment' });
     }
    };

     async function getComments(req, res) {
        try {
            const comments = await Comment.findAll({
                include: [
                    {
                        model: User,
                        attributes: ['name']
                    }
                ]
            });
            if (comments.length === 0) {
                return res.status(404).json({ message: 'No comments found for this post' });
            }
            return res.status(200).json(comments);
        } catch (error) {
            console.log('Error fetching comments', error);
            return res.status(500).json({ error: 'Error fetching comments' });
        }
    };

     async function getCommentsById(req, res) {
        const postId = req.params.postId;

        try {
            const comments = await Comment.findAll({ where: { postId } });
            if (comments.length === 0) {
                return res.status(404).json({ message: 'No comments found for this post' });
            }
            return res.status(200).json(comments);
        } catch (error) {
            console.log('Error fetching comments', error);
            return res.status(500).json({ error: 'Error fetching comments' });
        }
    };

     async function like(req, res) {
        const postId = req.params.postId;
        const userId = req.user.id;
    
        try{
            const likeExist = await Like.findOne({where: {postId, userId}});
    
            if (likeExist) {;
                await Like.destroy({where: {id: likeExist.id}})
                return res.status(200).json('You unkiked the post');
            } else {
                await Like.create({postId, userId});
                return res.status(200).json('You liked the post');
            }
    
        } catch (error) {
            console.log('Error liking the post', error);
            return res.status(500).json('Error liking the post');
        }
    };

     async function getLikesById(req, res) {
        const postId = req.params.postId;

        try { 

            const likeCount = await Like.count({where: {postId}});

            const likes = await Like.findAll({
                where: {postId},
                include: [
                    {
                        model: User,
                        attributes: ['name']
                    }
                ]
            });
            if (likes.length === 0) {
                return res.status(404).json('No likes found');
            }

            return res.status(200).json({likes, likeCount});

        } catch (error) {
            console.log('Error fetching likes');
            return res.status(500).json('Error fetching likes');
        }
    };

     async function getLikes(req, res) {
        try { 

            const likes = await Like.findAll({
                include: [
                    {
                        model: User,
                        attributes: ['name']
                    }
                ]
            });
    
            if (likes.length === 0) {
                return res.status(404).json('No likes found');
            }
    
            return res.status(200).json(likes);
    
        } catch (error) {
            console.log('Error fetching likes');
            return res.status(500).json('Error fetching likes');
        }
    };

     async function add_reply(req, res) {
        const { commentId } = req.params;
        const { content } = req.body;
        const userId = req.user.id;
        const userName = req.user.name;
    
        if (!content) {
            return res.status(400).json({ error: 'Content is required' });
          }
        
          try {
            const newReply = await Reply.create({ commentId, userId, content, name: userName });
            return res.status(201).json({ message: 'Reply created successfully', reply: newReply });
          } catch (error) {
            console.log('Error creating reply', error);
            return res.status(500).json({ error: 'Error creating reply' });
          }
    }

module.exports = {
    postContent,
    getPosts,
    getPostsById,
    getMyPosts,
    deletePost,
    add_Comment,
    getComments,
    getCommentsById,
    like,
    getLikesById,
    getLikes,
    add_reply,
};