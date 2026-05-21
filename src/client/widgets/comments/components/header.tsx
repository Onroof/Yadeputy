import { Button } from '@ui-kit/button';
import { Title } from '@ui-kit/title';

export function Header(props: Props) {
	const { title, onButtonClick, buttonLabel } = props;

	return (
		<header className="w-full flex sm:flex-row flex-col gap-y-3 justify-between mb-3">
			<Title level="3">{title}</Title>
			<Button onClick={onButtonClick}>{buttonLabel}</Button>
		</header>
	);
}

type Props = {
	onButtonClick(): void;
	buttonLabel: string;
	title: string;
};
