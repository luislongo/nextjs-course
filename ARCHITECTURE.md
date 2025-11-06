# Clean Architecture Guide for This Next.js Project

This document proposes a scalable folder structure applying Clean Architecture principles to a Next.js (App Router) codebase, plus minimal examples to illustrate each layer.

## Proposed Folder Structure
```
/ (repo root)
├─ app/                          # Framework/UI layer (Next.js pages & route handlers)
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ products/
│  │  ├─ [id]/
│  │  │  ├─ page.tsx             # Gets product + renders AddToCart
│  │  │  ├─ AddToCartButton.tsx  # Calls use-case via facade
│  ├─ api/                       # Route handlers delegate to application layer
│  │  ├─ products/
│  │  │  ├─ route.ts
├─ domain/                       # Enterprise business rules (pure, no framework)
│  ├─ entities/
│  │  ├─ Product.ts
│  ├─ value-objects/
│  │  ├─ Money.ts
│  ├─ services/                  # Domain services (pure functions)
│  ├─ events/
├─ application/                  # Application (use-cases, orchestrates domain + ports)
│  ├─ use-cases/
│  │  ├─ AddProductToCart.ts
│  │  ├─ GetProductById.ts
│  ├─ dto/                       # Input/Output shapes for use-cases (simple types)
│  ├─ ports/                     # Interfaces (abstraction of external services)
│  │  ├─ ProductRepository.ts
│  │  ├─ CartRepository.ts
│  ├─ facades/                   # Thin layer exposing grouped use-cases to UI
│  ├─ mappers/                   # DTO <-> Entity transformations
├─ infrastructure/               # Adapters implementing ports (external details)
│  ├─ persistence/
│  │  ├─ prisma/
│  │  │  ├─ client.ts
│  │  │  ├─ ProductPrismaRepository.ts
│  │  ├─ in-memory/
│  │  │  ├─ InMemoryProductRepository.ts
│  ├─ http/                      # External API clients
│  ├─ auth/                      # Auth provider implementations
│  ├─ config/                    # Env, config loading
├─ interface/                    # Optional: controllers/presenters (if you want separation)
│  ├─ controllers/
│  │  ├─ ProductController.ts
│  ├─ presenters/
│  ├─ adapters/                  # Request/response translators
├─ lib/                          # Cross-cutting (logging, errors, time, tracing)
│  ├─ logger.ts
│  ├─ errors/
├─ tests/
│  ├─ unit/
│  │  ├─ domain/
│  │  ├─ application/
│  ├─ integration/
│  ├─ e2e/
├─ scripts/                      # Maintenance / tooling scripts
├─ ARCHITECTURE.md
├─ README.md
├─ package.json
├─ tsconfig.json
```

## Layer Purpose & Dependency Rules
- domain: No imports from other project layers. Pure TypeScript (no Next.js, fetch, DB, etc.).
- application: Imports domain + its own ports/dto. No infrastructure or framework imports.
- infrastructure: Implements application ports; may import application port interfaces + domain entities (for mapping), but never use-cases.
- app (UI) / interface: May import application facades/use-cases and domain entities for rendering. Should not import infrastructure directly—keep testability.

Flow (inward): UI → application (use-case) → domain. Implementations (infrastructure) depend on abstractions (ports) defined in application layer.

## Example Code Snippets
### Domain Entity (`domain/entities/Product.ts`)
```ts
export class Product {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly priceCents: number
  ) {
    if (!name) throw new Error('Product name required');
    if (priceCents < 0) throw new Error('Price must be >= 0');
  }
  get priceInDollars(): number { return this.priceCents / 100; }
}
```

### Port Interface (`application/ports/ProductRepository.ts`)
```ts
import { Product } from '../../domain/entities/Product';
export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  listRecent(limit: number): Promise<Product[]>;
}
```

### Use Case (`application/use-cases/GetProductById.ts`)
```ts
import { ProductRepository } from '../ports/ProductRepository';
import { Product } from '../../domain/entities/Product';

export class GetProductById {
  constructor(private repo: ProductRepository) {}
  async execute(id: string): Promise<Product | null> {
    return this.repo.findById(id);
  }
}
```

### Infrastructure Implementation (`infrastructure/persistence/prisma/ProductPrismaRepository.ts`)
```ts
import { prisma } from './client';
import { ProductRepository } from '../../../application/ports/ProductRepository';
import { Product } from '../../../domain/entities/Product';

export class ProductPrismaRepository implements ProductRepository {
  async findById(id: string) {
    const row = await prisma.product.findUnique({ where: { id } });
    return row ? new Product(row.id, row.name, row.priceCents) : null;
  }
  async listRecent(limit: number) {
    const rows = await prisma.product.findMany({ orderBy: { createdAt: 'desc' }, take: limit });
    return rows.map(r => new Product(r.id, r.name, r.priceCents));
  }
}
```

### Facade (optional) (`application/facades/ProductFacade.ts`)
```ts
import { GetProductById } from '../use-cases/GetProductById';
import { ProductRepository } from '../ports/ProductRepository';

export class ProductFacade {
  constructor(private repo: ProductRepository) {}
  getProduct(id: string) {
    return new GetProductById(this.repo).execute(id);
  }
}
```

### UI Usage (`app/products/[id]/page.tsx`)
```ts
import { ProductPrismaRepository } from '../../../infrastructure/persistence/prisma/ProductPrismaRepository';
import { ProductFacade } from '../../../application/facades/ProductFacade';

export default async function ProductPage({ params: { id } }: { params: { id: string } }) {
  const facade = new ProductFacade(new ProductPrismaRepository());
  const product = await facade.getProduct(id);
  if (!product) return <div>Not found</div>;
  return <div>{product.name} – ${product.priceInDollars}</div>;
}
```
(For better testability you can inject the facade via a provider or DI container instead of constructing directly.)

### Add To Cart Use Case Example (`application/use-cases/AddProductToCart.ts`)
```ts
import { CartRepository } from '../ports/CartRepository';
import { ProductRepository } from '../ports/ProductRepository';

export class AddProductToCart {
  constructor(private products: ProductRepository, private cart: CartRepository) {}
  async execute(userId: string, productId: string) {
    const product = await this.products.findById(productId);
    if (!product) throw new Error('Product not found');
    await this.cart.add(userId, product);
  }
}
```

### UI Button Calling Use Case (Client Component)
```tsx
'use client'
import React from 'react';
import { AddProductToCart } from '../../../application/use-cases/AddProductToCart';
import { ProductPrismaRepository } from '../../../infrastructure/persistence/prisma/ProductPrismaRepository';
import { CartPrismaRepository } from '../../../infrastructure/persistence/prisma/CartPrismaRepository';

export function AddToCartButton({ id, userId }: { id: string; userId: string }) {
  async function handleClick() {
    const uc = new AddProductToCart(new ProductPrismaRepository(), new CartPrismaRepository());
    await uc.execute(userId, id);
    // Trigger UI feedback (toast, etc.)
  }
  return <button onClick={handleClick}>Add To Cart</button>;
}
```
(Alternatively call an internal API route that invokes the use case server-side, avoiding direct DB access in the client component.)

## Testing Strategy
- Unit (domain): Pure functions/entities—no mocks needed beyond simple stubs.
- Unit (application): Mock ports (repositories); assert use-case behavior.
- Integration (infrastructure): Run against test DB or in-memory substitute.
- e2e: Use Playwright/Cypress hitting Next.js routes.
Mirror folder names under `tests/` for clarity.

## Dependency Direction Summary
```
UI (app) ---> application ---> domain
               ↑
        infrastructure (implements ports)
```
Infrastructure points inward (implements interfaces defined inward). Framework specifics stay at edges.

## Naming & Conventions
- Entities: PascalCase nouns (Product, CartItem).
- Use cases: VerbPhrase (AddProductToCart, GetProductById).
- Ports: NounRepository / Service / Gateway.
- DTO: Suffix DTO if ambiguous (ProductDTO) else simple types.
- Avoid leaking ORM types outside infrastructure.

## Incremental Adoption
You can introduce layers gradually: start with domain/entities + use-cases + ports; later extract infrastructure & facades as complexity grows.

## Common Pitfalls
- Letting React components import ORM models (violates boundaries).
- Putting validation only in UI instead of domain constructors.
- Circular imports between use-cases.
- Over-abstraction for trivial features (keep pragmatic).

## When To Simplify
Small feature or spike: UI directly calls repository implementation; later extract use-case when behavior/validation expands.

## DI / Composition Options
1. Manual new (simple, verbose).  
2. Simple factory file exporting prewired facades.  
3. Lightweight container (e.g. `tsyringe`) only when constructor graphs grow.

---
Keep domain pure and defend boundaries; everything else can evolve.
