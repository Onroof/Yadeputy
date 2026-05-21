export type QueryApiOptions<TData = unknown, TError = unknown> = {
	enabled?: boolean;
	/**
	 * The time in milliseconds after data is considered stale.
	 * If set to `Infinity`, the data will never be considered stale.
	 */
	retry?: number;
	staleTime?: number;
	refetchInterval?: number;
	refetchIntervalInBackground?: boolean;
	refetchOnWindowFocus?: boolean;
	refetchOnReconnect?: boolean;
	refetchOnMount?: boolean;
	retryOnMount?: boolean;
	onSuccess?: (data: TData) => void;
	onError?: (err: TError) => void;
	onSettled?: (data: TData | undefined, error: TError | null) => void;
};

export type MutationApiOptions<TData = unknown, TError = unknown> = {
	onSuccess?: (data: TData) => void;
	onError?: (err: TError) => void;
	onSettled?: (data: TData | undefined, error: TError | null) => void;
};

export const DEFAULT_PAGE_QUERY_API_OPTIONS = {
	refetchOnMount: true,
	refetchOnWindowFocus: false,
};
