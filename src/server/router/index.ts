import { createRouter } from './context';

import { Routes } from '../../common/routes';
import { authRouter } from '../modules/auth/router';
import { transformer } from '../../common/utils';
import { userRouter } from '../modules/users/router';
import { deputiesRouter } from '../modules/deputies/router';
import { assemblyRouter } from '../modules/assemblies/router';

export const appRouter = createRouter()
	.transformer(transformer)
	.merge(Routes.Auth.root, authRouter)
	.merge(Routes.User.root, userRouter)
	.merge(Routes.Deputy.root, deputiesRouter)
	.merge('assembly.', assemblyRouter);

// export type definition of API
export type AppRouter = typeof appRouter;
