import {z} from 'zod';
import {UserDTO} from '../../../common/dtos';
import {Routes} from '../../../common/routes';
import {Result} from '../../../common/utils';
import {createRouter} from '../../router/context';
import {UserError} from './enums';
import {UserMapper} from './mappers/user.mapper';

export const userRouter = createRouter()
	.query(Routes.User.getProfile, {
		input: z.object({
			userId: z.string()
		}),
		output: z.promise(z.instanceof(Result<UserDTO, UserError>)),
		async resolve({ctx, input}) {
			const userResult = await ctx.userService.getUserById({
				userId: input.userId
			});

			return userResult.mapSuccess(UserMapper.mapToDto);
		}
	});
