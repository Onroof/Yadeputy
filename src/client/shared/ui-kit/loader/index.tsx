export const Loader: React.FC<{
	className?: string;
}> = ({className}) => {
	return (
		<div className={'w-16 h-16 rounded-full border-r-primary border-8 animate-spin ' + className}>
			<div />
		</div>
	)
}
