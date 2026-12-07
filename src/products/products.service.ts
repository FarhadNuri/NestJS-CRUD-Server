import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './interfaces/product.interface.js';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Classic Cotton Crew T-Shirt',
      description: 'Soft breathable 100% cotton everyday t-shirt.',
      price: 850,
      category: 't-shirts',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Black', 'Navy'],
      inStock: true,
    },
    {
      id: 2,
      name: 'Oversized Graphic Tee',
      description: 'Relaxed fit heavyweight cotton t-shirt with chest print.',
      price: 1200,
      category: 't-shirts',
      sizes: ['M', 'L', 'XL'],
      colors: ['Charcoal', 'Cream'],
      inStock: true,
    },
    {
      id: 3,
      name: 'Striped Polo T-Shirt',
      description: 'Collar knit t-shirt suitable for smart casual wear.',
      price: 1450,
      category: 't-shirts',
      sizes: ['S', 'M', 'L'],
      colors: ['Olive', 'White'],
      inStock: false,
    },
    {
      id: 4,
      name: 'Slim Fit Indigo Jeans',
      description: 'Stretch denim jeans with a clean slim silhouette.',
      price: 2600,
      category: 'jeans',
      sizes: ['30', '32', '34', '36'],
      colors: ['Dark Indigo', 'Black'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Relaxed Straight Wash Jeans',
      description: 'Vintage stone-washed straight-leg cotton denim.',
      price: 2900,
      category: 'jeans',
      sizes: ['30', '32', '34'],
      colors: ['Light Blue', 'Mid Blue'],
      inStock: true,
    },
    {
      id: 6,
      name: 'Ripped Tapered Jeans',
      description: 'Tapered denim jeans with subtle distressed knee detail.',
      price: 3200,
      category: 'jeans',
      sizes: ['28', '30', '32'],
      colors: ['Washed Grey'],
      inStock: false,
    },
    {
      id: 7,
      name: 'Denim Trucker Jacket',
      description: 'Classic button-up denim jacket with chest flap pockets.',
      price: 4200,
      category: 'jackets',
      sizes: ['M', 'L', 'XL'],
      colors: ['Mid Blue', 'Black'],
      inStock: true,
    },
    {
      id: 8,
      name: 'Lightweight Bomber Jacket',
      description: 'Zip-up nylon bomber jacket with ribbed cuffs and hem.',
      price: 4800,
      category: 'jackets',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Olive', 'Black'],
      inStock: true,
    },
    {
      id: 9,
      name: 'Fleece Lined Parka Jacket',
      description: 'Warm hooded winter jacket with water-resistant shell.',
      price: 6200,
      category: 'jackets',
      sizes: ['M', 'L'],
      colors: ['Navy', 'Tan'],
      inStock: false,
    },
  ];

  private nextId = 10;

  findAll(
    category?: string,
    inStock?: boolean,
    minPrice?: number,
    maxPrice?: number,
  ): Product[] {
    let result = this.products;

    if (category !== undefined) {
      result = result.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (inStock !== undefined) {
      result = result.filter((product) => product.inStock === inStock);
    }

    if (minPrice !== undefined) {
      result = result.filter((product) => product.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      result = result.filter((product) => product.price <= maxPrice);
    }

    return result;
  }

  findOne(id: number): Product {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  findByCategory(category: string): Product[] {
    return this.products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase(),
    );
  }

  create(dto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      name: dto.name,
      description: dto.description,
      price: dto.price,
      category: dto.category,
      sizes: dto.sizes,
      colors: dto.colors,
      inStock: dto.inStock,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, dto: UpdateProductDto): Product {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    const existing = this.products[index];
    this.products[index] = {
      id: existing.id,
      name: dto.name ?? existing.name,
      description: dto.description ?? existing.description,
      price: dto.price ?? existing.price,
      category: dto.category ?? existing.category,
      sizes: dto.sizes ?? existing.sizes,
      colors: dto.colors ?? existing.colors,
      inStock: dto.inStock ?? existing.inStock,
    };
    return this.products[index];
  }

  remove(id: number): void {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    this.products.splice(index, 1);
  }
}
