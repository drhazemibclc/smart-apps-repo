import { Button, Heading, Hr, Section, Text } from '@react-email/components';

import type { SendEmailParams } from '..';
import { EmailLayout } from './_layout';

interface WelcomeEmailProps extends SendEmailParams {
	data?: {
		name: string;
	};
}

export default function Welcome({ data }: WelcomeEmailProps) {
	const { name } = data ?? { name: 'Yuki' };

	return (
		<EmailLayout previewText='Welcome to our store - Start shopping today!'>
			<Heading className='my-4 font-semibold text-2xl text-black leading-tight'>
				Welcome to our store, {name}!
			</Heading>

			<Text className='my-4 text-base text-gray-600 leading-relaxed'>
				Thank you for joining our community! We're thrilled to have you as part
				of our family. Get ready to discover amazing products, exclusive deals,
				and a shopping experience like no other.
			</Text>

			<Text className='my-4 text-base text-gray-600 leading-relaxed'>
				Here's what's waiting for you:
			</Text>

			<Section className='my-8 text-center'>
				<Button
					href='https://smart.vercel.app'
					className='inline-block rounded-md bg-black px-6 py-3 text-center font-semibold text-white no-underline'
				>
					Start Shopping
				</Button>
			</Section>

			<Hr className='my-8 border-gray-200' />

			<Section className='my-8'>
				<Text className='mb-4 font-semibold text-black text-lg'>
					🎉 Your exclusive perks:
				</Text>

				<Section className='my-4'>
					<Text className='mb-1 font-semibold text-base text-black'>
						🛍️ 15% off your first order
					</Text>
					<Text className='m-0 text-gray-600 text-sm leading-relaxed'>
						Use code WELCOME15 at checkout to save on your first purchase.
					</Text>
				</Section>

				<Section className='my-4'>
					<Text className='mb-1 font-semibold text-base text-black'>
						🚚 Free shipping on orders over $50
					</Text>
					<Text className='m-0 text-gray-600 text-sm leading-relaxed'>
						Enjoy complimentary shipping on qualifying orders to your doorstep.
					</Text>
				</Section>

				<Section className='my-4'>
					<Text className='mb-1 font-semibold text-base text-black'>
						⭐ Early access to sales
					</Text>
					<Text className='m-0 text-gray-600 text-sm leading-relaxed'>
						Be the first to know about new arrivals, exclusive deals, and
						seasonal sales.
					</Text>
				</Section>

				<Section className='my-4'>
					<Text className='mb-1 font-semibold text-base text-black'>
						💎 VIP customer support
					</Text>
					<Text className='m-0 text-gray-600 text-sm leading-relaxed'>
						Get priority support from our dedicated customer service team.
					</Text>
				</Section>
			</Section>
		</EmailLayout>
	);
}
