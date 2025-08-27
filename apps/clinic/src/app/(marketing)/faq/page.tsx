import { Badge } from '@smart/ui/badge';
import { Button } from '@smart/ui/button';
import { Card, CardContent } from '@smart/ui/card';
import {
	ArrowRightIcon,
	MailIcon,
	MessageSquareIcon,
	PhoneIcon,
} from '@smart/ui/icons';
import { Typography } from '@smart/ui/typography';
import Link from 'next/link';

import {
	FaqList,
	FaqProvider,
	FaqSearch,
} from '@/app/(marketing)/faq/page.client';
import { createMetadata } from '@/lib/metadata';

export const metadata = createMetadata({
	title: 'FAQ',
	description: 'Frequently Asked Questions about our products and services.',
});

export default function FAQPage() {
	return (
		<main>
			<FaqProvider>
				<section className='bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-20 dark:from-purple-950 dark:via-blue-950 dark:to-indigo-950'>
					<div className='container text-center'>
						<Badge
							variant='secondary'
							className='mb-6'
						>
							❓ Frequently Asked Questions
						</Badge>

						<Typography
							variant='h1'
							className='mb-6'
						>
							How Can We Help You?
						</Typography>

						<Typography
							variant='p'
							className='mx-auto mb-8 max-w-3xl text-muted-foreground text-xl'
						>
							Find quick answers to common questions about Smart. Search below
							or browse by category to get the help you need.
						</Typography>

						<FaqSearch />

						<Typography
							variant='p'
							className='text-muted-foreground'
						>
							Can't find what you're looking for?{' '}
							<Link
								href='/contact'
								className='font-medium text-primary hover:underline'
							>
								Contact our support team
							</Link>
						</Typography>
					</div>
				</section>

				<FaqList />
			</FaqProvider>

			<section className='container py-16'>
				<Card className='border-0 shadow-sm'>
					<CardContent className='p-8 text-center'>
						<Typography
							variant='h3'
							className='mb-4'
						>
							Still Need Help?
						</Typography>
						<Typography
							variant='p'
							className='mx-auto mb-8 max-w-2xl text-muted-foreground'
						>
							Can't find the answer you're looking for? Our support team is here
							to help you with any questions or issues you might have.
						</Typography>

						<div className='grid gap-6 md:grid-cols-3'>
							<div className='text-center'>
								<div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
									<MessageSquareIcon className='h-8 w-8 text-primary' />
								</div>
								<Typography
									variant='h6'
									className='mb-2'
								>
									Live Chat
								</Typography>
								<Typography
									variant='p'
									className='mb-4 text-muted-foreground text-sm'
								>
									Chat with our support team in real-time
								</Typography>
								<Button
									variant='outline'
									size='sm'
								>
									Start Chat
									<span className='sr-only'>Coming soon</span>
								</Button>
							</div>

							<div className='text-center'>
								<div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
									<MailIcon className='h-8 w-8 text-primary' />
								</div>
								<Typography
									variant='h6'
									className='mb-2'
								>
									Email Support
								</Typography>
								<Typography
									variant='p'
									className='mb-4 text-muted-foreground text-sm'
								>
									Get detailed help via email
								</Typography>
								<Button
									variant='outline'
									size='sm'
								>
									Send Email
									<span className='sr-only'>Coming soon</span>
								</Button>
							</div>

							<div className='text-center'>
								<div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
									<PhoneIcon className='h-8 w-8 text-primary' />
								</div>
								<Typography
									variant='h6'
									className='mb-2'
								>
									Phone Support
								</Typography>
								<Typography
									variant='p'
									className='mb-4 text-muted-foreground text-sm'
								>
									Speak directly with our team
								</Typography>
								<Button
									variant='outline'
									size='sm'
								>
									Call Now
								</Button>
							</div>
						</div>

						<div className='mt-8 border-gray-200 border-t pt-8'>
							<Typography
								variant='p'
								className='mb-4 text-muted-foreground'
							>
								Or visit our comprehensive help center
							</Typography>
							<Link href='/contact'>
								<Button>
									Contact Support
									<ArrowRightIcon className='ml-2 h-4 w-4' />
								</Button>
							</Link>
						</div>
					</CardContent>
				</Card>
			</section>
		</main>
	);
}
