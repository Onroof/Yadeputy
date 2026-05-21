export enum ResultState {
	Success,
	Failed
}

type ResultRocketJSONValue<Value, Error> = {
	state: ResultState;
	value?: Value;
	error?: Error;
};

export class Result<Value = undefined, Error = undefined> {
	constructor(
		private readonly state: ResultState,
		public readonly value?: Value,
		public readonly error?: Error
	) {}

	public get isOk() {
		return this.state === ResultState.Success;
	}

	public get isFailed() {
		return this.state === ResultState.Failed;
	}

	public static Ok<Value, Error = undefined>(value?: Value): Result<Value, Error> {
		return new Result<Value, Error>(ResultState.Success, value);
	}

	public static Fail<Error, Value = undefined>(error?: Error): Result<Value, Error> {
		return new Result<Value, Error>(ResultState.Failed, undefined, error);
	}

	public toJSONValue(): ResultRocketJSONValue<Value, Error> {
		return {
			state: this.state,
			value: this.value,
			error: this.error
		};
	}

	public static fromJSONValue<Value, Error>(value: ResultRocketJSONValue<Value, Error>): Result<Value, Error> {
		if (value.state === ResultState.Success) {
			return Result.Ok<Value, Error>(value.value);
		}

		return Result.Fail<Error, Value>(value.error);
	}

	public mapSuccess<NewValue>(
		mapper: ((value: Value) => NewValue) | (() => NewValue)
	): Result<NewValue, Error> {
		if (this.isOk) {
			return Result.Ok(mapper(this.value as Value));
		}

		return this as unknown as Result<NewValue, Error>;
	}

	public mapError<NewError>(
		mapper: ((value: Error) => NewError) | (() => NewError)
	): Result<Value, NewError> {
		if (this.isFailed) {
			return Result.Fail(mapper(this.error as Error));
		}

		return this as unknown as Result<Value, NewError>;
	}

	public andThen<NewValue, NewError = Error>(
		mapper: ((value: Value) => Promise<Result<NewValue, NewError>>) | (() => Promise<Result<NewValue, NewError>>)
	): Promise<Result<NewValue, NewError>>;

	public andThen<NewValue>(
		mapper: ((value: Value) => Result<NewValue, Error>) | (() => Result<NewValue, Error>)
	): Result<NewValue, Error>;

	public andThen<NewValue>(
		mapper: ((value: Value) => Result<NewValue, Error>) | (() => Result<NewValue, Error>)
			| ((value: Value) => Promise<Result<NewValue, Error>>) | (() => Promise<Result<NewValue, Error>>)
	): Result<NewValue, Error> | Promise<Result<NewValue, Error>> {
		if (this.isOk) {
			return mapper(this.value as Value);
		}

		return this as unknown as Result<NewValue, Error>;
	}

	public chain<T>(
		successCallback: ((value: Value) => T) | (() => T),
		errorCallback: ((error: Error) => T) | (() => T)
	): T {
		if (this.isOk) {
			return successCallback(this.value as Value);
		}

		return errorCallback(this.error as Error);
	}
}

export type ResultType<Value, E> = {
	isOk(): true;
	value: Value;
	error: undefined;
} | {
	isOk(): false;
	value: undefined;
	error: E;
}
