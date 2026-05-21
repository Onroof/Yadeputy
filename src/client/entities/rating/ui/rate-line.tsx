export function RateLine(props: Props) {
	const { value, progress } = props;

	return (
		<div className="w-full flex items-center">
			<p className="text-xs mr-2 w-2 text-center">{value}</p>
			<div className="grow bg-ghost rounded-md h-2">
				<div
					className={`rounded-md bg-primary h-full`}
					style={{
						width: `${progress}%`,
					}}
				/>
			</div>
		</div>
	);
}

type Props = {
	value: string;
	// Value in range from 0 to 1
	progress: number;
};
