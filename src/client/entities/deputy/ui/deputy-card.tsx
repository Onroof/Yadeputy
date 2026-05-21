import { ImageWithFallback } from '@ui-kit/image-with-fallback';
import { StarIcon } from '@ui-kit/icons/star';
import { Deputy } from '../model';
import { getImageOfDeputy, IMAGE_PLACEHOLDER } from '../lib';

export function DeputyCard(props: Props) {
	const { onClick, deputy } = props;

	const image_url = getImageOfDeputy(deputy.id);

	const dataset = [
		['Партия', deputy.fraction_name],
		['Зак. собрание', deputy.assembly_name],
		['Округ', deputy.constituency_name],
	];

	return (
		<button onClick={onClick} className="rounded-lg bg-primary">
			<article className="bg-base grid grid-cols-1 sm:grid-cols-[120px,_1fr] gap-x-7 border-primary border-4 rounded-lg p-4 gap-y-6 hover:-translate-x-2 hover:-translate-y-2 transition-transform h-full">
				<section className="flex flex-col items-center self-start">
					<ImageWithFallback
						src={image_url}
						fallbackSrc={IMAGE_PLACEHOLDER}
						className="object-cover w-full h-40 rounded-md sm:mb-4 bg-ghost-light"
						width="100%"
						height="160px"
						alt={`Фотография депутата ${deputy.name}`}
					/>
					<RatingBlock
						className="hidden sm:flex"
						rating={deputy.rating}
					/>
				</section>
				<section className="w-full grow">
					<h5 className="mb-4 text-xl font-semibold text-left">
						{deputy.name}
					</h5>
					<div className="grid grid-cols-[1fr,_minmax(min-content,_max-content)] content-start gap-y-3 justify-start gap-x-3">
						{dataset.map(([title, value]) => (
							<>
								<h6 className="font-semibold text-left grid-col-1">
									{title}:
								</h6>
								<span className="text-left grid-col-2">
									{value}
								</span>
							</>
						))}
					</div>
				</section>
				<RatingBlock
					className="flex sm:hidden"
					rating={deputy.rating}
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
	deputy: Deputy;

	onClick(): void;
};
