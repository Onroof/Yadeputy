import {UserKind} from '../../../../common/enums/user-kind';

export type AuthSessionBody = {
	uid: string;
	userKind: UserKind;
}
