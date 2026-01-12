const express = require('express')
const app = express()
const cors = require('cors')
const register = require('./routes/register')
const dbConnect = require('./db/db')
const login = require('./routes/login')
const fetchuser = require('./routes/fetchuser')
const createPost = require('./routes/createPost')
const fetchPosts = require('./routes/fetchPosts')
const like = require('./routes/like')
const totalLikes = require('./routes/totalLikes')
const postComment = require('./routes/postComment')
const fetchComments = require('./routes/fetchComments')
const fetchUsers = require('./routes/fetchUsers')
const follow = require('./routes/follow')
const profile = require('./routes/profile')
const savePost = require('./routes/savePost')
const fetchUpdateUser = require('./routes/fetxhUpdateUser')
const updateProfile = require('./routes/updateProfile')
const totalPosts  = require('./routes/totalPosts')
const likedPosts = require('./routes/likedPosts')
const savedPosts = require('./routes/savedPosts')

app.use(express.json({limit : '5mb'}))
app.use(cors({origin : '*'}))
dbConnect()

app.post('/register', register);
app.post('/login', login);
app.post('/fetchuser', fetchuser);
app.post('/createpost', createPost);
app.get('/posts', fetchPosts);
app.post('/like', like);
app.post('/total-likes', totalLikes);
app.post('/comment', postComment);
app.get('/fetch-comments/:id', fetchComments);
app.post('/total-posts', totalPosts);
app.get('/fetch-users', fetchUsers);
app.post('/follow', follow)
app.get('/profile/:userId', profile)
app.post('/save', savePost);
app.get('/fetch-update-user/:userId', fetchUpdateUser)
app.post('/update-profile', updateProfile)
app.get('/liked/:user', likedPosts)
app.get('/saved/:user', savedPosts);

app.listen(3001, () => console.log('Server statrted'))