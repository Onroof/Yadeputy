import { currentUserApi, useCurrentUser } from '@client/entities/current-user';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FormProvider, useForm } from 'react-hook-form';
import { UserKind } from '@shared/enums';
import { Button } from '@ui-kit/button';
import { Checkbox } from '@ui-kit/checkbox';
import { Input } from '@ui-kit/input';

export const SignUpForm = () => {
	const setAuthUser = useCurrentUser((state) => state.setAuthUser);

	const { signUp } = currentUserApi.useSignUp();

	const methods = useForm<Parameters<typeof signUp>[0]>({
		mode: 'onChange',
	});

	const { handleSubmit } = methods;

	const router = useRouter();

	const onSubmit = async (formData: Parameters<typeof signUp>[0]) => {
		const user = await signUp({
			...formData,
			kind: UserKind.User,
		});
		setAuthUser(user as any);
		await router.push('/');
		router.reload();
	};

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col col-start-1 col-end-2 self-center max-w-[440px] md:min-w-[440px]"
			>
				<Input
					className="mb-6 w-full"
					name="email"
					type="email"
					label="Email"
					placeholder="Ваш email"
				/>

				<Input
					className="mb-6 w-full"
					name="password"
					type="password"
					label="Пароль"
					placeholder="Придумайте пароль"
				/>

				<Input
					className="mb-6 w-full"
					name="repeat-password"
					type="password"
					label="Повторите пароль"
					placeholder="Повторите пароль"
				/>

				<Checkbox
					name="remember-me"
					label={
						<span>
							Я согласен с
							<Link href="/">
								<span className="underline">
									условиями использования данных
								</span>
							</Link>{' '}
							и{' '}
							<Link href="/">
								<span className="underline">
									политикой обработки данных
								</span>
							</Link>
						</span>
					}
					className="mb-6"
				/>

				<Button type="submit" className="mb-5">
					Зарегистрироваться
				</Button>

				<span>
					Уже с нами?{' '}
					<Link href="/auth/sign-in">
						<span className="underline cursor-pointer">
							Войдите в аккаунт
						</span>
					</Link>
				</span>
			</form>
		</FormProvider>
	);
};

export default SignUpForm;
