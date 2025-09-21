import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { PostsService } from '../posts.service';

@Injectable()
export class PostExistsPipe implements PipeTransform {
  constructor(private readonly postsSerice: PostsService) {}
  transform(value: any, metadata: ArgumentMetadata) {
    try {
      this.postsSerice.findOne(value);
    } catch (e) {
      throw new NotFoundException('Post with this id is not found');
    }
    return value;
  }
}
