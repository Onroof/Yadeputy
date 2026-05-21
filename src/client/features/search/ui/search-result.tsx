import { Assembly } from '@client/entities/assembly';
import { Deputy } from '@client/entities/deputy';
import { Button } from '@ui-kit/button';
import { Title } from '@ui-kit/title';
import React from 'react';

export function SearchResult<T extends Assembly | Deputy>({
	items,
	title,
	className,
	renderElement,
	incomplete = false,
}: Props<T>) {
	const [isExpanded, setIsExpanded] = React.useState(false);

	const isRestrictionApplied = items.length > 3 && incomplete;

	const toggleExpansion = () => {
		if (!isRestrictionApplied) return;

		setIsExpanded((value) => !value);
	};

	const body = React.useMemo(() => {
		if (!items.length) {
			return <p>Ничего не найдено</p>;
		}

		if (isRestrictionApplied && !isExpanded) {
			return items.slice(0, 3).map(renderElement);
		}

		return items.map(renderElement);
	}, [items, renderElement, isRestrictionApplied, isExpanded]);

	return (
		<section className={'mt-16 ' + className}>
			<header>
				<Title level="2">{title}</Title>
			</header>
			<main
				className={
					'mt-8 ' +
					(items.length > 0 &&
						'grid grid-cols-[repeat(auto-fill,_minmax(min(450px,_86vw),_1fr))] gap-x-12 gap-y-10')
				}
			>
				{body}
			</main>
			{isRestrictionApplied && (
				<Button
					onClick={toggleExpansion}
					className="block mx-auto mt-8"
				>
					{isExpanded ? 'Скрыть' : 'Смотреть все'}
				</Button>
			)}
		</section>
	);
}

type Props<T extends Deputy | Assembly> = {
	items: T[];
	className?: string;
	title: string;
	renderElement: (item: T) => React.ReactNode | JSX.Element;
	incomplete?: boolean;
};
