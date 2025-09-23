import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { User } from 'src/auth/entities/user.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private postsRepository: Repository<Post>,
  ) {}

  async findAll(): Promise<Post[]> {
    return this.postsRepository.find({
      relations: ['authorName'],
    });
  }

  async findOne(id: number): Promise<Post> {
    const signlePost = await this.postsRepository.findOne({
      where: { id },
      relations: ['authorName'],
    });
    if (!signlePost) {
      throw new NotFoundException(`post with ID ${id} not found`);
    }
    return signlePost;
  }

  async create(createPostData: CreatePostDto, authorName: User): Promise<Post> {
    const newPost = this.postsRepository.create({
      title: createPostData.title,
      content: createPostData.content,
      authorName,
    });
    return this.postsRepository.save(newPost);
  }

  async update(id: number, updatePostData: UpdatePostDto,user:User): Promise<Post> {
    const findPostToUpdate = await this.findOne(id);
    if (updatePostData.title) {
      findPostToUpdate.title = updatePostData.title;
    }
    if (updatePostData.content) {
      findPostToUpdate.content = updatePostData.content;
    }
    
    return this.postsRepository.save(findPostToUpdate);
  }
}
