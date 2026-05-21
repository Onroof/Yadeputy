import React from 'react';
import { FAQInstance } from '../model';

export function FAQElement(props: FAQInstance) {
	const { question, answer } = props;
	const ref = React.useRef<HTMLDetailsElement>(null);
	React.useLayoutEffect(() => {
		if (!ref.current) {
			return;
		}
		ref.current.style.maxHeight = ref.current?.clientHeight + 'px';
	}, []);

	return (
		<article className="rounded-2xl border-4 border-primary mb-8">
			<details className="w-full" ref={ref}>
				<summary className="flex justify-between w-full items-center cursor-pointer p-6 text-xl font-semibold text-primary ">
					{question}
					<div
						className="w-0 h-0
						border-t-primary border-l-transparent border-r-transparent
						border-t-[10px] border-l-[10px] border-r-[10px]
					"
					/>
				</summary>
				<div className="p-6 pt-0">{answer}</div>
			</details>
		</article>
	);
}
