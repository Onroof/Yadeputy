import { RateLine, ratingLib } from '@client/entities/rating';
import { VoteSelect } from '@client/features/vote-select';
import { StarIcon } from '@ui-kit/icons/star';
import { Title } from '@ui-kit/title';
import React from 'react';
import {
	TARGET_RATING_DETAILS_QUERY_MAP,
	TARGET_RATING_QUERY_MAP,
	TARGET_VOTE_TARGET_MAP,
} from './constants';
import { Target } from './enums';

export function Rating(props: Props) {
	const { target, targetId } = props;
	const { rating } = TARGET_RATING_QUERY_MAP.get(target)(targetId);
	const { ratingDetails } =
		TARGET_RATING_DETAILS_QUERY_MAP.get(target)(targetId);

	const percentageRating = React.useMemo(
		() =>
			ratingLib.getRatingProgress(
				ratingDetails || ratingLib.DEFAULT_RATINGS
			),
		[ratingDetails]
	);

	return (
		<section className="w-full grow">
			<div className="w-full flex justify-between mb-4">
				<Title level="3">Рейтинг</Title>
				<span className="fill-primary text-primary flex items-center gap-x-2">
					<StarIcon />
					{rating || '-'}
				</span>
			</div>

			<article className="mb-8">
				{percentageRating.map(([rating, progress]) => (
					<RateLine
						key={rating}
						progress={Math.round(progress * 100)}
						value={rating}
					/>
				))}
			</article>

			<VoteSelect
				target={TARGET_VOTE_TARGET_MAP.get(target)}
				targetId={targetId}
			/>
		</section>
	);
}

Rating.Target = Target;

type Props = {
	target: Target;
	targetId: string;
};
