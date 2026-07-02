import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products/available
  // Diletakkan SEBELUM /:id agar tidak tertangkap sebagai parameter id
  @Get('available')
  findAvailable() {
    return {
      success: true,
      data: this.productsService.findAvailable(),
    };
  }

  // GET /products/category/:category
  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    return {
      success: true,
      data: this.productsService.findByCategory(category),
    };
  }

  // GET /products
  @Get()
  findAll() {
    return {
      success: true,
      data: this.productsService.findAll(),
    };
  }

  // GET /products/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return {
      success: true,
      data: this.productsService.findOne(id),
    };
  }

  // POST /products
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return {
      success: true,
      message: 'Produk berhasil ditambahkan',
      data: this.productsService.create(createProductDto),
    };
  }

  // PUT /products/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return {
      success: true,
      message: 'Produk berhasil diupdate',
      data: this.productsService.update(id, updateProductDto),
    };
  }

  // DELETE /products/:id
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return {
      success: true,
      message: 'Produk berhasil dihapus',
      data: this.productsService.remove(id),
    };
  }
}