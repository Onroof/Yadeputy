import {useFormContext} from 'react-hook-form';

export const Input: React.FC<Props> = (props) => {
	const {
		name,
		label,
		onChange,
		type,
		placeholder,
		className
	} = props;

	const {register} = useFormContext();

	const control = register(name);

	return (
		<label className={'flex flex-col' + ' ' + className}>
			<span className='pl-2 text-sm'>
				{label}
			</span>
			<input
				{...control}
				onChange={(event) => {
					if (onChange) onChange(event);
					control.onChange(event);
				}}
				placeholder={placeholder}
				type={type}
				className='mt-2 py-3 px-4 bg-ghost rounded-lg text-font-base'
			/>
		</label>
	);
};

type Props = {
	name: string;
	label: string;
	type: HTMLInputElement['type'];
	placeholder?: string;
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	className?: string;
}
