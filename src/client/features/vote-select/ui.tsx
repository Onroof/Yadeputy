import { useCurrentUser } from '@client/entities/current-user';
import { StarIcon } from '@ui-kit/icons/star';
import { Loader } from '@ui-kit/loader';
import React from 'react';
import { SignInButton } from '../sign-in-button';
import {
	TARGET_MUTATION_MAP,
	TARGET_USER_RATING_QUERY_MAP,
	VOTE_VALUES,
} from './constants';
import { Target } from './enums';

export function VoteSelect(props: Props) {
	const { target, targetId } = props;

	const user = useCurrentUser((state) => state.user);
	const {
		rate,
		state: { isLoading },
	} = TARGET_MUTATION_MAP.get(target)(targetId);
	const { currentUserRate } =
		TARGET_USER_RATING_QUERY_MAP.get(target)(targetId);

	const [hoveredValue, setHoveredValue] = React.useState<number>(0);

	if (!user) {
		<SignInButton />;
	}

	if (isLoading) {
		<section className="flex">
			<Loader className=" !w-6 !h-6 border-2" />
		</section>;
	}

	return (
		<>
			{VOTE_VALUES.map((value) => (
				<button
					key={value}
					className={[
						value > (hoveredValue || currentUserRate || 0)
							? 'fill-ghost'
							: 'fill-primary',
						'p-1 w-7 h-7',
					].join(' ')}
					onMouseEnter={() => setHoveredValue(value)}
					onMouseLeave={() => setHoveredValue(0)}
					onClick={() => rate(value)}
				>
					<StarIcon />
				</button>
			))}
		</>
	);
}

VoteSelect.Target = Target;

type Props = {
	target: Target;
	targetId: string;
};
