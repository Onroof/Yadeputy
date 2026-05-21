import { NextPage } from 'next';
import { DefaultLayout } from '@client/shared/layouts/default';
import { Title } from '@ui-kit/title';
import {
	projectAuthorLib,
	ProjectAuthorCard,
} from '@client/entities/project-author';

const AboutPage: NextPage = () => {
	return (
		<DefaultLayout prefferedView={DefaultLayout.View.WithSignInOffer}>
			<section className="pt-10 w-full">
				<Title level="1" className="mb-8">
					О проекте
				</Title>
				<section className="w-full">
					<p className="max-w-2xl text-justify">
						<strong>
							Можете ли Вы вспомнить имя депутата госдумы от
							вашего региона? Может депутата регионального
							законодательного собрания?
						</strong>
						<br />
						<br />
						Чем занимаются региональные законодательные органы
						власти? Хорошо ли они исполняют свои полномочия? Стоит
						ли снова голосовать за своего депутата на предстоящих
						выборах?
						<br />
						<br />
						Наш проект Я.Депутат старается помочь гражданам ответить
						на все эти вопросы и пытается облегчить диалог обычных
						граждан и законодательной ветви власти.
						<br />
						<br />
						Для этого мы собрали и структурировали информацию о всех
						депутатах и законодательных органах власти РФ, а также
						подключили функцию оценки и комментирования их работы
						пользователями с последующей возможностью отчитаться
						перед гражданами о проделанной ими работе. Помимо этого,
						мы также постарались разработать систему постраничных
						форумов, на которых депутаты могут получить
						конструктивную обратную связь от граждан о своих идеях
						законопроектов.
						<br />
						<br />
						В отличие от других систем, концентрирующихся на
						отдельных органах исполнительной власти и не позволяющей
						оценивать их работу, Я.Депутат позволяет гражданам не
						только заявить о проблемах в своем районе или регионе,
						но также выразить мнение о конкретном депутате, чего
						зачастую не хватает не только гражданам перед выборами,
						но также партиям и федеральным органам власти для
						подбора достойных кандидатов и улучшения их работы. В
						существующих kpi и индексах работы депутатов
						взаимодействие граданами воспринимается как
						дополнительный параметр, в то время проекте общение с
						избирателями вынесено на передний план.
						<br />
						<br />
						Своим студенческим проектом мы надеемся сделать
						законодательную власть в России более прозрачной, а
						взаимодействие власти с гражданами – более эффективным.
					</p>
				</section>
				<section className="mt-12 w-full">
					<Title level="2" className="mb-8">
						Наша комада
					</Title>
					<Title level="3" className="mb-6">
						Авторы проекта
					</Title>
					<div className="grid grid-cols-[repeat(auto-fit,_minmax(260px,_1fr))] gap-20 max-w-5xl mb-8">
						{projectAuthorLib.PROJECT_AUTHORS_LIST.map(
							ProjectAuthorCard
						)}
					</div>
					<Title level="3" className="mb-6">
						Участники проекта
					</Title>
					<div className="grid grid-cols-[repeat(auto-fit,_minmax(260px,_1fr))] gap-20 max-w-5xl ">
						{projectAuthorLib.PROJECT_ASSISTANTS_LIST.map(
							ProjectAuthorCard
						)}
						<div className="visibility-hidden"></div>
						<div className="visibility-hidden"></div>
					</div>
				</section>
				<section className="mt-12 w-full">
					<Title level="3" className="mb-6">
						Для СМИ
					</Title>

					<p className="max-w-2xl text-justify">
						Проект Я.Депутат в анонимном виде при помощи
						количественных методов обрабатывает данные
						пользователей, выделяет наиболее важные проблемы
						регионов, определяет популярность депутатов и партий, а
						также обеспечивает площадку для обсуждения
						законодательных инициатив депутатов. <br />
						<br />
						По запросам предоставления аналитики для средств
						массовой информации, пожалуйста, свяжитесь с командой
						сопровождения проекта Я.Депутат по почте
						examplename@yadeputat.ru.
					</p>
				</section>

				<section className="mt-12 w-full">
					<Title level="3" className="mb-6">
						Влиять на политику стало проще!
					</Title>

					<div className="grid grid-cols-[repeat(auto-fit,_minmax(min(220px,_96vw),_1fr))] w-full gap-6">
						{[
							'Статистически значимая. Рейтинговая система',
							'Открытость данных для каждого пользователя',
							'Возможность комментировать работу и получать обратную связь от региональных депутатов',
							'Возможность конструктуивного диалога о  законопроектах',
						].map((arg) => (
							<span
								key={arg}
								className="flex items-center p-4 text-center bg-transparent rounded-lg border-4 border-primary h-[220px] w-[220px]"
							>
								{arg}
							</span>
						))}
					</div>
				</section>
			</section>
		</DefaultLayout>
	);
};

export default AboutPage;
