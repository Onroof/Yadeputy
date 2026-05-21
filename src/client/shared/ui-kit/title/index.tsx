type Props = {
	children: React.ReactNode;
	level: '1' | '2' | '3';
	className?: string;
};

export const Title: React.FC<Props> = (props) => {
	const {children, level, className} = props;

	const sizeMap: Record<Props['level'], string> = {
		1: 'text-3xl md:text-4xl font-bold',
		2: 'text-2xl md:text-3xl font-bold',
		3: 'text-xl md:text-2xl, font-medium',
	};

	return (
		<h1 className={sizeMap[level] + ' ' + className}>
			{children}
		</h1>
	);
}
