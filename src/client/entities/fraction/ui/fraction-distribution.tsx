import React from "react";
import { countTotalDeputiesAmount, getFractionColor, sortFractions } from "../lib";

export function FractionDistribution(props: Props) {
	const {fractionDeputiesAmountMap} = props;

	const distPairs: Array<[string, number]> = React.useMemo(
		() => sortFractions(fractionDeputiesAmountMap),
		[fractionDeputiesAmountMap]
	);
	const totalDeputiesAmount = React.useMemo(
		() => countTotalDeputiesAmount(fractionDeputiesAmountMap),
		[fractionDeputiesAmountMap]
	);

	return (
		<article className='w-full'>
			<p className='text-primary font-semibold mb-2'>Распределение мест:</p>
			<section className='w-full flex rounded-md overflow-hidden'>
				{
					distPairs.map(([fractionId, deputiesAmount], index) => (
						<div
							key={fractionId}
							style={{
								backgroundColor: getFractionColor({fractionId, index}),
									width: `${deputiesAmount / totalDeputiesAmount * 100}%`,
							}}
							className='text-center h-10 leading-[40px] text-white'
						>
							{deputiesAmount}
						</div>
					))
				}
			</section>
		</article>
	)
}

type Props = {
	fractionDeputiesAmountMap: Record<string, number>
}
