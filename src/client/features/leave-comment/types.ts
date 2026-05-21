import { Target } from "./enums";

export type Props = {
	target: Target;
	targetId: string;
	onSubmitted?(): void;
}
