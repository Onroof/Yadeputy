import { DefaultLayout } from '@client/shared/layouts/default';
import { PageView } from './_types';
import { SignInForm } from './_views/sign-in';
import { SignUpForm } from './_views/sign-up';

export const PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP = new Map()
	.set(PageView.SignIn, DefaultLayout.View.WithSignUpOffer)
	.set(PageView.SignUp, DefaultLayout.View.WithSignInOffer);

export const PAGE_VIEW_TITLE_MAP = new Map()
	.set(PageView.SignIn, 'Вход')
	.set(PageView.SignUp, 'Регистрация');

export const PAGE_VIEW_REPRESENTATION_MAP = new Map()
	.set(PageView.SignIn, SignInForm)
	.set(PageView.SignUp, SignUpForm);

export default () => null
