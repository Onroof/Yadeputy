import { useRouter } from 'next/router';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from '@ui-kit/button';
import { Input } from '@ui-kit/input';
import { currentUserApi, useCurrentUser } from '@client/entities/current-user';

export const SignInForm = () => {
	const setAuthUser = useCurrentUser((state) => state.setAuthUser);
	const router = useRouter();
	const methods = useForm<{
		email: string;
		password: string;
	}>({
		mode: 'onChange',
	});
	const { handleSubmit } = methods;

	const { signIn } = currentUserApi.useSignIn();

	const onSubmit = async (formData: { email: string; password: string }) => {
		try {
			const data = await signIn(formData);
			setAuthUser(data);
			router.reload();
		} catch {
			console.error('Could not sign in');
		}
	};

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="
				max-w-[440px] md:min-w-[440px]
				self-center col-start-1 col-end-2
			"
			>
				<Input
					className="w-full mb-6"
					name="email"
					type="email"
					label="Email"
					placeholder="Ваш email"
				/>

				<Input
					className="w-full mb-6"
					name="password"
					type="password"
					label="Пароль"
					placeholder="Ваш пароль"
				/>

				<Button type="submit">Войти</Button>
			</form>
		</FormProvider>
	);
};

export default SignInForm;
