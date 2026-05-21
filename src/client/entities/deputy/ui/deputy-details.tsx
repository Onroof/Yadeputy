import React from 'react';
import { Deputy } from '../model';

export function DeputyDetails(props: Props) {
	const { deputy } = props;
	return (
		<div className="grid grid-cols-[auto,_1fr] gap-x-4 gap-y-2">
			{[
				['Собрание', deputy.assembly_name],
				['Партия', deputy.fraction_name],
				['Округ', deputy.constituency_name],
				['Год рождения', deputy.birth_year],
			]
				.filter(([, value]) => !!value)
				.map(([title, value]) => (
					<React.Fragment key={title}>
						<p className="text-primary font-semibold">{title}: </p>
						<p className="w-full">{value}</p>
					</React.Fragment>
				))}
		</div>
	);
}

type Props = {
	deputy: Deputy;
};
