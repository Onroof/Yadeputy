export type Props = {
	className?: string;
	src: string;
	fallbackSrc: string;
	alt: string;
} & SizeSettings;

type SizeSettings =
	| {
		width: string | number;
		height: string | number;
		layout?: 'fixed' | 'intrinsic' | 'responsive';
	}
	| { layout: 'fill' };
