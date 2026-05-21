import { Button } from '@ui-kit/button';
import { useRouter } from 'next/router';

export function SignInButton() {
	const router = useRouter();

	return (
		<Button
			className="w-full"
			onClick={() => {
				router.push('/auth/sign-in');
			}}
		>
			Войдите, чтобы голосовать
		</Button>
	);
}
