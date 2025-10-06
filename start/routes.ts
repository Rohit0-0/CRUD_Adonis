/*
|--------------------------------------------------------------------------
| routers file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import PostsController from '#controllers/posts_controller'
import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.get('/posts', [PostsController,'index'])       // List all posts
router.post('/posts', [PostsController, 'store'])      // Create a post
router.get('/posts/:id', [PostsController, 'show'])    // Get single post
router.put('/posts/:id', [PostsController, 'update'])  // Update post
router.delete('/posts/:id', [PostsController, 'destroy']) // Delete post