export const Button: React.FC<Props> = (props) => {
	const { children, onClick, className, type = 'button' } = props;

	return (
		<button
			type={type}
			onClick={onClick}
			className={'px-4 py-3 rounded-lg bg-primary text-base' + ' ' + className}
		>
			{children}
		</button>
	);
};

type Props = {
	onClick?: () => void;
	children: React.ReactNode;
	className?: string;
	type?: 'submit' | 'reset' | 'button';
};
