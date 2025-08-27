import { cn } from '@smart/ui';
import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';
import type * as React from 'react';

const typographyVariants = cva('mb-1 font-normal text-base leading-7', {
	variants: {
		variant: {
			h1: 'mb-8 scroll-m-20 text-balance font-extrabold text-7xl tracking-tight lg:text-8xl',
			h2: 'mb-5 scroll-m-20 text-balance font-bold text-5xl tracking-tight first:mt-0 lg:text-6xl',
			h3: 'mb-4 scroll-m-20 text-balance font-semibold text-4xl tracking-tight lg:text-5xl',
			h4: 'mb-3 scroll-m-20 text-balance font-semibold text-3xl tracking-tight lg:text-4xl',
			h5: 'mb-2.5 scroll-m-20 text-balance font-semibold text-xl tracking-tight lg:text-2xl',
			h6: 'mb-2 scroll-m-20 text-balance font-semibold text-lg tracking-tight lg:text-xl',
			p: 'text-pretty text-base lg:text-lg',
			ul: 'my-4 ml-6 list-disc [&>li]:mt-2',
			ol: '"my-4 ml-6 list-decimal [&>li]:mt-2',
			blockquote:
				'mt-6 inline-flex border-l-2 pl-6 italic before:content-["“"] after:content-["”"]',
			code: 'relative w-fit rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-medium font-mono text-sm',
			caption: 'block text-sm tracking-wide',
		},
	},
	defaultVariants: {
		variant: 'p',
	},
});

interface TypographyProps
	extends React.ComponentProps<'p'>,
		VariantProps<typeof typographyVariants> {
	component?: React.ElementType;
}

function Typography({
	className,
	variant = 'p',
	component,
	...props
}: TypographyProps) {
	const Comp = component ?? (variant as React.ElementType);

	return (
		<Comp
			data-slot='typography'
			className={cn(typographyVariants({ variant }), className)}
			{...props}
		/>
	);
}

export { Typography, typographyVariants };
