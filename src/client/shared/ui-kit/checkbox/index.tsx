import React from 'react';

export const Checkbox: React.FC<Props> = (props) => {
	const { name, label, className } = props;
	const [isChecked, setIsChecked] = React.useState(false);

	return (
		<label className={'cursor-pointer flex items-center' + ' ' + className}>
			<input
				name={name}
				className="hidden"
				type="checkbox"
				checked={isChecked}
				onChange={(event) => setIsChecked(event.target.checked)}
			/>
			<div className="w-5 h-5 shrink-0 rounded-s bg-ghost flex items-center justify-center">
				{isChecked && (
					<div className="w-2 h-2 rounded-s bg-primary"></div>
				)}
			</div>
			<span className="ml-2">{label}</span>
		</label>
	);
};

export type Props = {
	name: string;
	label: React.ReactNode;
	className?: string;
};
