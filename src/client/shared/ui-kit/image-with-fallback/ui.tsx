import { Props } from './types';
import Image from 'next/image';
import React from 'react';

export function ImageWithFallback(props: Props) {
	const { className, src, fallbackSrc, alt, ...restProps } = props;

	const [isInitialImageError, setIsInitialImageError] = React.useState(true);

	const handleError = (error: React.SyntheticEvent<HTMLImageElement>) => {
		if (isInitialImageError) {
			(error.target as HTMLImageElement).src = fallbackSrc;
			setIsInitialImageError(false);
		}
	};

	return (
		<Image
			{...restProps}
			src={src}
			className={className}
			alt={alt}
			onError={handleError}
		/>
	);
}
