function getImageOfAssembly(assemblyId: string) {
	return `/assets/images/assemblies/${assemblyId}.png`;
}

const IMAGE_PLACEHODER = '/assets/images/assembly-placeholder.png';

export const publicLib = { getImageOfAssembly, IMAGE_PLACEHODER };
