import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Categories (12 Marketplace Categories)')
@Public()
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'List the 12 main SooqJordan marketplace categories and subcategories' })
  async getCategories() {
    return this.categoriesService.findAllMainCategories();
  }
}
