import Image from 'next/image';
import Link from 'next/link';

import { Search } from '@/app/_components/header/search';
import { UserButton } from '@/app/_components/header/user-button';

export function Header() {
	return (
		<header className='sticky inset-0 z-50 flex flex-col justify-center gap-4 border-b bg-background/70 py-4 backdrop-blur-xl backdrop-saturate-150 md:h-16'>
			<Link
				href='/'
				className='flex justify-center gap-2 md:hidden'
			>
				<Image
					src='/assets/images/logo.svg'
					alt='smart-logo'
					width={32}
					height={32}
					className='size-6 object-cover dark:invert'
				/>
				<span className='text-balance font-semibold text-xl tracking-tight lg:text-2xl'>
					Smart
				</span>
			</Link>

			<div className='container flex items-center justify-between gap-4'>
				<Link
					href='/'
					className='hidden items-center gap-2 md:flex'
				>
					<Image
						src='/assets/images/logo.svg'
						alt='smart-logo'
						width={32}
						height={32}
						className='size-8 object-cover dark:invert'
					/>
					<span className='font-bold text-xl'>Smart</span>
				</Link>

				<Search />

				<UserButton />
			</div>
		</header>
	);
}
