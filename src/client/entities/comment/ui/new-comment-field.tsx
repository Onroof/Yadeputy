import { Button } from '@ui-kit/button';
import React from 'react';
import { escapeComment } from '../lib';

export function NewCommentField(props: Props) {
	const { className, onSubmit } = props;
	const [message, setMessage] = React.useState<string>('');

	const handleSubmit = () => {
		onSubmit(escapeComment(message));
	};

	return (
		<article className={['p-6 bg-ghost rounded-xl', className].join(' ')}>
			<p className="text-l mb-3">Ваш комментарий: </p>
			<textarea
				onChange={(event) => setMessage(event.target.value)}
				value={message}
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				// @ts-ignore
				resize="vertical"
				placeholder="Введите комментарий"
				className="w-full rounded-xl min-h-[100px] p-4"
			/>
			<Button onClick={handleSubmit}>Отправить</Button>
		</article>
	);
}

type Props = {
	className?: string;
	onSubmit(message: string): void;
};
