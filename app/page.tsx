import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import FavoriteButton from '@/components/FavoriteButton';

async function getProducts() {
  return await prisma.product.findMany({
    take: 6,
    orderBy: { createdAt: 'desc' },
  });
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Vintage Eyewear"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
        </div>
        <div className="container relative z-10 text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-light tracking-[0.2em] uppercase">
            Rima Vintage
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Premium eyewear crafted with strength and elegance
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border border-foreground hover:bg-foreground hover:text-background transition-colors duration-300 text-sm tracking-widest"
          >
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.2em] uppercase">
              NEW ARRIVALS
            </h2>
            <div className="w-16 h-px bg-foreground mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product: any) => {
              const hasDiscount = product.discount && product.discount > 0;
              const discountedPrice = hasDiscount
                ? product.price * (1 - (product.discount / 100))
                : product.price;

              return (
                <Card key={product.id} className="border-0 shadow-none overflow-hidden group relative">
                  <FavoriteButton productId={product.id} />
                  <Link href={`/product/${product.id}`}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-6 text-center">
                      <h3 className="text-lg font-light tracking-wider mb-2">{product.name}</h3>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider mb-3">
                        {product.category}
                      </p>
                      <div className="flex items-center justify-center gap-2">
                        {hasDiscount ? (
                          <>
                            <span className="text-xl font-medium">${discountedPrice.toFixed(2)}</span>
                            <span className="text-sm text-muted-foreground line-through">
                              ${product.price.toFixed(2)}
                            </span>
                            <span className="text-xs text-destructive font-medium">
                              -{product.discount}%
                            </span>
                          </>
                        ) : (
                          <span className="text-xl font-medium">${product.price.toFixed(2)}</span>
                        )}
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
