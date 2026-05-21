import { View } from './enums';

export type Props = {
	prefferedView: View;
	children: React.ReactNode;
	mainClassName?: string;
	meta?: HTMLMetaElement[];
};
