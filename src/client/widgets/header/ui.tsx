import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { LogoIcon } from '@ui-kit/icons/logo';
import { View } from './enums';
import { Props } from './types';
import { currentUserApi } from '@client/entities/current-user';
import { useIsPageScrolled } from '@client/shared/hooks';

const VIEW_AUTH_BUTTON_MESSAGE_MAP = new Map()
	.set(View.SignUp, 'Регистрация')
	.set(View.SignIn, 'Войти')
	.set(View.LoggedIn, 'Выход');

const VIEW_PAIRED_PAGE_LINK_MAP = new Map()
	.set(View.SignUp, '/auth/sign-in')
	.set(View.SignIn, '/auth/sign-up');

export function Header(props: Props) {
	const { view } = props;

	const router = useRouter();
	const isPinned = useIsPageScrolled();

	const { signOut } = currentUserApi.useSignOut();

	const [isVisible, setIsVisible] = React.useState(false);

	const toggleVisibility = () => {
		setIsVisible((isVisible) => !isVisible);
	};

	const onAuthButtonClick = async (
		event: React.MouseEvent<HTMLButtonElement>
	) => {
		event.preventDefault();

		if (view === View.LoggedIn) {
			handleSignOut();
			return;
		}

		redirectToPairedPage();
	};

	async function handleSignOut() {
		await signOut();
		router.reload();
		return;
	}

	function redirectToPairedPage() {
		const nextPage = VIEW_PAIRED_PAGE_LINK_MAP.get(view);

		router.replace(nextPage, undefined, { shallow: false });
	}

	const authButtonMessage = VIEW_AUTH_BUTTON_MESSAGE_MAP.get(view);

	return (
		<header
			className={`sticky top-0 w-screen px-[7vw] py-6 z-50 transition-colors ${
				isPinned && 'bg-base'
			}`}
		>
			<nav className="flex justify-between">
				<Link href="/">
					<button className="mr-8 z-10">
						<LogoIcon />
					</button>
				</Link>
				<button
					className={`p-2 md:hidden z-10 transition-color duration-300 ${
						isVisible ? 'text-base' : 'text-primary'
					}`}
					onClick={toggleVisibility}
				>
					<div className="rounded-md w-4 h-[3px] bg-current mb-0.5" />
					<div className="rounded-md w-4 h-[3px] bg-current mb-0.5" />
					<div className="rounded-md w-4 h-[3px] bg-current" />
				</button>
				<ul
					className={`
						h-screen bg-primary md:bg-transparent md:h-auto translate-x-full flex w-full align-center
						gap-x-9 md:translate-x-0 md:relative fixed top-0 left-0 flex-col md:flex-row justify-center
						items-center gap-y-6 md:gap-y-0 transition-transform md:transition-none duration-300
						text-base md:text-font z-0
						${isVisible && '!translate-x-0'}
					`}
				>
					<li className="flex items-center">
						<Link href="/about">О проекте</Link>
					</li>
					<li className="flex items-center">
						<Link href="/faq">FAQ</Link>
					</li>

					<li className="md:ml-auto">
						<button type="button" onClick={onAuthButtonClick}>
							<span className="p-2 block bg-primary text-base rounded-xl min-w-[155px] text-center">
								{authButtonMessage}
							</span>
						</button>
					</li>
				</ul>
			</nav>
		</header>
	);
}

Header.View = View;
