import { getFractionColor } from '../lib';
import { Fraction } from '../model';

export function FractionList(props: Props) {
	const { fractions } = props;

	return (
		<>
			<p className="font-semibold text-primary mb-1">Фракции: </p>
			{fractions
				?.filter((el): el is Fraction => !!el)
				.map((fraction, index) => (
					<div
						className="ml-6 flex gap-2 items-center mb-2"
						key={fraction.id}
					>
						<div
							className="w-3 h-3 rounded-full"
							style={{
								backgroundColor: getFractionColor({
									fractionId: fraction.id,
									index,
								}),
							}}
						/>
						{fraction?.name}
					</div>
				))}
		</>
	);
}

type Props = {
	fractions: Fraction[];
};
