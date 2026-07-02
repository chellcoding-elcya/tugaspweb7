import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products: Product[] = [
  { id: 1, name: 'Kaos Polos Putih', price: 120000, category: 'Baju', stock: 30, isAvailable: true, createdAt: new Date() },
  { id: 2, name: 'Kemeja Flanel Merah', price: 250000, category: 'Baju', stock: 20, isAvailable: true, createdAt: new Date() },
  { id: 3, name: 'Celana Jeans Slim Fit', price: 350000, category: 'Celana', stock: 15, isAvailable: true, createdAt: new Date() },
  { id: 4, name: 'Celana Chino Hitam', price: 280000, category: 'Celana', stock: 18, isAvailable: false, createdAt: new Date() },
  { id: 5, name: 'Hoodie Oversize Abu', price: 320000, category: 'Outer', stock: 12, isAvailable: false, createdAt: new Date() },
  { id: 6, name: 'Jaket Denim Biru', price: 450000, category: 'Outer', stock: 10, isAvailable: true, createdAt: new Date() },
  { id: 7, name: 'Sneakers Casual Putih', price: 650000, category: 'Sepatu', stock: 8, isAvailable: false, createdAt: new Date() },
  { id: 8, name: 'Topi Baseball Hitam', price: 95000, category: 'Aksesori', stock: 25, isAvailable: false, createdAt: new Date() },
  { id: 9, name: 'Tas Selempang Canvas', price: 180000, category: 'Aksesori', stock: 0, isAvailable: false, createdAt: new Date() },
  { id: 10, name: 'Sweater Rajut Cream', price: 290000, category: 'Outer', stock: 14, isAvailable: true, createdAt: new Date() },
];

  private nextId = 11;

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }
    return product;
  }

  findByCategory(category: string): Product[] {
    return this.products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  findAvailable(): Product[] {
    return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
  }

  create(dto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      name: dto.name,
      price: dto.price,
      category: dto.category,
      stock: dto.stock,
      isAvailable: dto.isAvailable ?? true,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, dto: UpdateProductDto): Product {
    const product = this.findOne(id);

    if (dto.name !== undefined) product.name = dto.name;
    if (dto.price !== undefined) product.price = dto.price;
    if (dto.category !== undefined) product.category = dto.category;
    if (dto.stock !== undefined) product.stock = dto.stock;
    if (dto.isAvailable !== undefined) product.isAvailable = dto.isAvailable;

    return product;
  }

  remove(id: number): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }
    const deleted = this.products.splice(index, 1);
    return deleted[0];
  }
}