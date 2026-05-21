import { Assembly, AssemblyCard } from '@client/entities/assembly';
import { Deputy, DeputyCard } from '@client/entities/deputy';
import {
	Search,
	SearchResult,
	searchLib,
	SearchTypes,
} from '@client/features/search';
import { DefaultLayout } from '@client/shared/layouts/default';
import { Loader } from '@ui-kit/loader';
import { Title } from '@ui-kit/title';
import type { NextPage } from 'next';
import React from 'react';
import { EnumType } from '@shared/utils/enum-type';
import { AssemblyDTO, DeputyDTO } from '../common/dtos';
import { useRouter } from 'next/router';

const Home: NextPage = () => {
	const router = useRouter();
	const [foundDeputies, setFoundDeputies] = React.useState<null | Deputy[]>(
		null
	);
	const [foundAssemblies, setFoundAssemblies] = React.useState<
		null | Assembly[]
	>(null);

	const [searchState, setSearchState] = React.useState<
		EnumType<typeof searchLib.SearchState>
	>(searchLib.SearchState.Idle);

	const isLoading = searchState === searchLib.SearchState.Loading;
	const isIdle = searchState === searchLib.SearchState.Idle;

	const onSearchFinished = React.useCallback(
		(searchResult: SearchTypes.SearchResult) => {
			if (!searchResult) {
				setFoundDeputies(null);
				setFoundAssemblies(null);
				return;
			}

			setFoundDeputies(searchResult.deputies);
			setFoundAssemblies(searchResult.assemblies);
		},
		[setFoundAssemblies, setFoundDeputies]
	);

	const onStateChanged = (state: EnumType<typeof searchLib.SearchState>) => {
		setSearchState(state);
	};

	return (
		<DefaultLayout prefferedView={DefaultLayout.View.WithSignUpOffer}>
			<article
				className={
					'grow flex flex-col pt-10 mx-auto w-full min-h-[80vh] transition-all ' +
					`${
						foundDeputies ||
						foundAssemblies ||
						(isLoading && 'justify-start') ||
						'justify-center'
					}`
				}
			>
				<div
					className={
						('w-full flex flex-col h-fit ' +
							// (inputValue.length > 0) &&
							isIdle &&
							' max-sm:-translate-y-1/2') ||
						'translate-y-0'
					}
				>
					<Title className="mb-8 font-normal" level="2">
						Быстрый и удобный поиск депутатов
					</Title>
					<Search
						onStateChanged={onStateChanged}
						onSearchFinished={onSearchFinished}
					/>
				</div>
				<div className="fixed top-0 right-0 rounded-full translate-x-2/4 -translate-y-2/4 homepage__circle--top homepage__circle" />
				<div className="fixed bottom-0 left-0 rounded-full -translate-x-2/4 translate-y-2/4 homepage__circle--bottom homepage__circle" />

				{isLoading && (
					<section className="flex justify-center items-center w-full h-full grow">
						<Loader />
					</section>
				)}

				{foundAssemblies && foundDeputies && (
					<>
						<SearchResult<AssemblyDTO>
							title="Законодательные собрания"
							renderElement={(assembly) => (
								<AssemblyCard
									key={`assembly-${assembly.id}`}
									assembly={assembly}
									onClick={() =>
										router.push(
											`/assemblies/${assembly.id}`
										)
									}
								/>
							)}
							items={foundAssemblies}
							incomplete
						/>
						<SearchResult<DeputyDTO>
							title="Депутаты"
							renderElement={(deputy) => (
								<DeputyCard
									key={`deputy-${deputy.id}`}
									onClick={() =>
										router.push(`/deputies/${deputy.id}`)
									}
									deputy={deputy}
								/>
							)}
							items={foundDeputies}
						/>
					</>
				)}
			</article>
		</DefaultLayout>
	);
};

export default Home;
