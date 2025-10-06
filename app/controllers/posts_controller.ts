import type { HttpContext } from '@adonisjs/core/http'
import Post from '#models/post'
import { schema } from '@adonisjs/validator'
export default class PostsController {
  public async index({ response }: HttpContext) {
    const posts = await Post.all()
    return response.ok(posts)
  }

  public async store({ request, response }: HttpContext) {
    const postSchema = schema.create({
      title: schema.string({ trim: true }),
      content: schema.string({ trim: true }),
    })
    const payload = await request.validate({ schema: postSchema })
    const post = await Post.create(payload)
    return response.created(post)
  }

  public async show({ params, response }: HttpContext) {
    const post = await Post.findOrFail(params.id)
    return response.ok(post)
  }

  public async update({ params, request, response }: HttpContext) {
    const post = await Post.findOrFail(params.id)
    const payload = request.only(['title', 'content'])
    post.merge(payload)
    await post.save()
    return response.ok(post)
  }

  public async destroy({ params, response }: HttpContext) {
    const post = await Post.findOrFail(params.id)
    await post.delete()
    return response.noContent()
  }
}
