const { User } = require('./user');
const { Comment } = require('./comment');
const { Post } = require('./post');
const { Like } = require('./like');
const { Reply } = require('./reply');

User.hasMany(Comment, {foreignKey: 'userId', onDelete: 'CASCADE'});
Comment.belongsTo(User, {foreignKey: 'userId'});

User.hasMany(Like, {foreignKey: 'userId', onDelete: 'CASCADE'});
Like.belongsTo(User, {foreignKey: 'userId'});

Post.hasMany(Like, {foreignKey: 'postId', onDelete: 'CASCADE'});
Like.belongsTo(Post, {foreignKey: 'postId'});

Post.hasMany(Comment, {foreignKey: 'postId', onDelete: 'CASCADE'});
Comment.belongsTo(Post, {foreignKey: 'postId'});

Comment.hasMany(Reply, {foreignKey: 'commentId', onDelete: 'CASCADE'});
Reply.belongsTo(Comment, {foreignKey: 'commentId'});

User.hasMany(Reply, {foreignKey: 'userId', onDelete: 'CASCADE'});
Reply.belongsTo(User, {foreignKey: 'userId'});

module.exports = { User, Comment, Post, Like, Reply};