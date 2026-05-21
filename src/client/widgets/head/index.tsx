import NextHead from 'next/head';

export const Head = (props: Props) => (
	<NextHead>
		<>
			<title>Я.Депутат</title>
			<meta
				name="description"
				content="сайт, позволяющий связать депутатов и граждан"
			/>
			{props.meta}
			<link rel="icon" href="/favicon.ico" />
		</>
	</NextHead>
);

type Props = {
	meta?: HTMLMetaElement[];
};
