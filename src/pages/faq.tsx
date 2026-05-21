import { NextPage } from 'next';
import React from 'react';
import { DefaultLayout } from '@client/shared/layouts/default';
import { Title } from '@ui-kit/title';
import { FAQElement, faqLib } from '@client/entities/faq';

const FAQPage: NextPage = () => {
	return (
		<DefaultLayout prefferedView={DefaultLayout.View.WithSignUpOffer}>
			<section className="pt-10 w-full max-w-[1000px]">
				<Title level="2" className="mb-8">
					FAQ
				</Title>
				<p className="mb-8">
					На этой странице Вы можете найти ответы на популярные
					вопросы, заданные другими пользователями.
				</p>
				<p className="mb-12">
					Напишите нам и может Ваш вопрос будет следующим!
				</p>
				{faqLib.FAQ_LIST.map(FAQElement)}
			</section>
		</DefaultLayout>
	);
};

export default FAQPage;
