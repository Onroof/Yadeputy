import { Assembly } from '@client/entities/assembly';
import { Deputy } from '@client/entities/deputy';
import { State } from './lib';

export type Props = {
	onSearchFinished(results: SearchResult | null): void;
	onStateChanged(state: State): void;
};

export type SearchResult = {
	deputies: Deputy[];
	assemblies: Assembly[];
};
