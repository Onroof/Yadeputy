import React from 'react';

export function useIsPageScrolled() {
	const [isScrolled, setIsScrolled] = React.useState(
		typeof window === 'undefined' ? false : window.scrollY > 0
	);

	React.useEffect(() => {
		const handler = () => {
			const currentIsScrolled =
				typeof window === 'undefined' ? false : window.scrollY > 0;

			if (currentIsScrolled !== isScrolled) {
				setIsScrolled(currentIsScrolled);
			}
		};

		window.addEventListener('scroll', handler);

		return () => window.removeEventListener('scroll', handler);
	}, [setIsScrolled, isScrolled]);

	return isScrolled;
}
