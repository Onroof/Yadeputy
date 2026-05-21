import { ImageWithFallback } from '@ui-kit/image-with-fallback';
import { StarIcon } from '@ui-kit/icons/star';
import { Assembly } from '../model';

export function AssemblyCard(props: Props) {
	const { assembly, onClick } = props;

	const dataset = [
		['Депутаты', assembly.deputies_amount],
		['Фракции', assembly.fractions_amount],
	];

	const imageSrc = `/assets/images/assemblies/${assembly.id}.png`;

	return (
		<button onClick={onClick} className="bg-primary rounded-lg">
			<article className="bg-base grid grid-cols-1 sm:grid-cols-[120px_minmax(min-content,_1fr)] gap-x-7 border-primary border-4 rounded-lg p-4 gap-y-6 hover:-translate-x-2 hover:-translate-y-2 transition-transform h-full">
				<section className="flex flex-col items-center self-start">
					<ImageWithFallback
						src={imageSrc}
						className="sm:mb-4 rounded-md w-full h-40 object-cover bg-ghost-light"
						width="100%"
						height="160px"
						fallbackSrc="/assets/images/assembly-placeholder.png"
						alt={`Фото здания ${assembly.name}`}
					/>
					<RatingBlock
						className="sm:flex hidden"
						rating={assembly.rating}
					/>
				</section>
				<section>
					<h5 className="font-semibold text-xl text-left mb-4">
						{assembly.name}
					</h5>
					<div className="grid grid-cols-2 content-start gap-y-3 justify-start gap-x-3">
						{dataset.map(([title, value]) => (
							<>
								<h6 className="grid-col-1 text-left font-semibold">
									{title}:
								</h6>
								<span className="grid-col-2 text-left">
									{value}
								</span>
							</>
						))}
					</div>
				</section>
				<RatingBlock
					className="sm:hidden flex"
					rating={assembly.rating}
				/>
			</article>
		</button>
	);
}

const RatingBlock = (props: { rating: number; className?: string }) => (
	<div
		className={`col-span-1 font-bold items-center gap-x-3 fill-primary text-primary ${
			props.className || ''
		}`}
	>
		<StarIcon />
		<p>{props.rating || '-'}</p>
	</div>
);

type Props = {
	assembly: Assembly;
	onClick(): void;
};
