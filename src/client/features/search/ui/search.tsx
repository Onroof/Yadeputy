import { debounce } from '@shared/utils/debounce';
import { SearchIcon } from '@ui-kit/icons/search';
import { useRouter } from 'next/router';
import React from 'react';
import { useSearch } from '../api';
import { State } from '../lib';
import { Props } from '../types';

const SEARCH_DEBOUNCE_TIME = 700;

export function Search(props: Props) {
	const { onSearchFinished, onStateChanged } = props;

	const router = useRouter();

	const searchRequest = React.useRef<string>('');
	const [inputValue, setInputValue] = React.useState('');
	const [isSearchTouched, setIsSearchTouched] = React.useState(false);

	const setSearchRequest = React.useCallback(
		(value: string) => {
			searchRequest.current = value;
		},
		[searchRequest]
	);

	const debouncedSetSearchRequest = debounce(
		setSearchRequest,
		SEARCH_DEBOUNCE_TIME
	);

	const debouncedSetQuery = React.useCallback(
		debounce((value: string) => {
			router.query.search = value;
			router.replace(router);
		}, SEARCH_DEBOUNCE_TIME),
		[router]
	);

	const handleSearchQueryChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const value = event.target?.value || '';

		setIsSearchTouched(true);
		setInputValue(value);
		debouncedSetSearchRequest(value);
		debouncedSetQuery(value);
	};

	const {
		data,
		state: { isLoading, isIdle },
	} = useSearch(searchRequest.current, { enabled: !!searchRequest.current });

	// initial search query setup since next router query is empty on initial render
	React.useEffect(() => {
		if (!inputValue && router.query.search && !isSearchTouched) {
			const value = Array.isArray(router.query.search)
				? router.query.search[0] || ''
				: router.query.search || '';

			setInputValue(value);
			setSearchRequest(value);
		}
	}, [router.query.search, inputValue, isSearchTouched, setSearchRequest]);

	// clears input and search on reidrect.
	React.useEffect(() => {
		if (!router.query.search && inputValue.length) {
			setInputValue('');
			setSearchRequest('');
		}
	}, [router.asPath, searchRequest.current, setInputValue, setSearchRequest]);

	// callback notifications section
	React.useEffect(() => {
		onSearchFinished(data ?? null);
	}, [onSearchFinished, data]);

	React.useEffect(() => {
		if (isLoading) {
			onStateChanged(State.Loading);
			return;
		}

		onStateChanged(State.Idle);
	}, [isIdle, isLoading, onStateChanged]);
	// end callback notifications section

	return (
		<label className="flex relative w-full rounded-lg border-primary border-[3px]">
			<input
				value={inputValue}
				onChange={handleSearchQueryChange}
				className="py-5 pr-16 pl-6 w-full text-left rounded-lg"
				type="text"
				placeholder="Искать по округу, депутату, законодательному собранию..."
			/>
			<SearchIcon className="absolute right-6 top-1/2 -translate-y-2/4" />
		</label>
	);
}
