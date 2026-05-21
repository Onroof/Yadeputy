import { ProjectAuthor } from './model';
import Image from 'next/image';

export function ProjectAuthorCard(props: ProjectAuthor) {
	const { position, name, photo_url, description } = props;
	return (
		<article className="flex flex-col max-w-[300px]">
			<div className="overflow-hidden relative mb-2 w-full rounded-md after:content-[' '] after:inline-block after:w-full after:pt-[100%] ">
				<Image
					src={photo_url}
					className="absolute top-0 right-0 bottom-0 left-0 mb-2 rounded-md"
					alt={`Фотография ${name}`}
					layout="fill"
				/>
			</div>
			<p className="mb-4 font-semibold text-xxl">{name}</p>
			<p className="mb-4">{position}</p>
			<p className="">{description}</p>
		</article>
	);
}
