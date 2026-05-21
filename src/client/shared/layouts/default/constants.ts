import { Header } from '@client/widgets/header';
import { View } from './enums';

export const PREFFERED_VIEW_HEADER_VIEW_MAP = new Map()
	.set(View.WithSignInOffer, Header.View.SignIn)
	.set(View.WithSignUpOffer, Header.View.SignUp);
