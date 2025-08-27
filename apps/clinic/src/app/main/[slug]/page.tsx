import { db } from '@smart/database';
import { HydrateClient } from '@smart/trpc/client';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getBaseUrl } from '@/lib/utils';
import { ProductCardSkeleton } from '~/components/product-card-skeleton';
import { ProductDetail } from '~/components/product-detail';
import { RelativeProducts } from '~/components/relative-products';

export default async function Page({ params: { slug } }: Props) {
	try {
		const product = await db.product.findUniqueOrThrow({
			where: {
				slug,
			},
			include: {
				category: {
					select: {
						id: true,
						name: true, // Fix: Include the category name
					},
				},
				seller: {
					select: {
						name: true, // Fix: Include the seller name
					},
				},
			},
		});

		const reviews = await db.review.findMany({
			where: { productId: product.id },
		});

		const jsonLd = {
			'@context': 'https://schema.org',
			'@type': 'Product',
			name: product.name,
			image: product.image,
			description: product.description,
			sku: product.id,
			category: product.category.name,
			offers: {
				'@type': 'Offer',
				url: `${getBaseUrl()}/${slug}`,
				priceCurrency: 'USD',
				price: (
					Number.parseFloat(product.price) *
					(1 - product.discount / 100)
				).toFixed(2),
				priceValidUntil: new Date(
					Date.now() + 30 * 24 * 60 * 60 * 1000
				).toISOString(),
				availability:
					product.stock > 0
						? 'https://schema.org/InStock'
						: 'https://schema.org/OutOfStock',
				seller: {
					'@type': 'Organization',
					name: product.seller.name,
				},
			},
			aggregateRating: {
				'@type': 'AggregateRating',
				ratingValue: reviews.reduce((acc, review) => acc + review.rating, 0),
				reviewCount: reviews.length,
			},
		};

		return (
			<HydrateClient>
				<script
					type='application/ld+json'
					// eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <fix>
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>

				<main className='container py-4'>
					<h1 className='sr-only'>{product.name}</h1>
					<Suspense
						fallback={
							<div className='flex h-[calc(100dvh-6rem)] w-full flex-col items-center justify-center gap-4'>
								<div className='size-9 animate-spin rounded-full border-4 border-primary border-t-transparent' />
								<p className='text-lg text-muted-foreground'>
									Loading product...
								</p>
							</div>
						}
					>
						<ProductDetail id={product.id} />
					</Suspense>

					<section className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
						<h2 className='sr-only'>Related Products</h2>

						<Suspense
							fallback={Array.from({ length: 12 }, (_, idx) => (
								<ProductCardSkeleton key={idx} />
							))}
						>
							<RelativeProducts
								categoryId={product.category.id}
								productId={product.id}
							/>
						</Suspense>
					</section>
				</main>
			</HydrateClient>
		);
	} catch {
		notFound();
	}
}
