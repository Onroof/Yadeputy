import { assemblyApi } from '@client/entities/assembly';
import { FractionDistribution } from '@client/entities/fraction';
import { DEFAULT_PAGE_QUERY_API_OPTIONS } from '@client/shared/api-options';

export function AssemblyFractionDistribution(props: Props) {
	const { assemblyId } = props;

	const { distribution } = assemblyApi.useGetDeputiesDistribution(
		{
			assembly_id: assemblyId,
		},
		DEFAULT_PAGE_QUERY_API_OPTIONS
	);

	return <FractionDistribution fractionDeputiesAmountMap={distribution} />;
}

type Props = {
	assemblyId: string;
};
