import { ProjectAuthor } from './model';

export const PROJECT_AUTHORS_LIST: ProjectAuthor[] = [
	{
		name: 'Максим Хавроненко',
		position: `
Студент магистратуры Факультета политологии МГУ
Победитель всероссийского чемпионата по дебатам 2017, PolitPRpro 2020.
		`,
		photo_url: '/assets/images/authors/maxim.jpg',
		description: 'Руководитель проекта, аналитик данных',
	},
	{
		name: 'Андрей Ефременков',
		position: 'Руководитель отдела разработки ПО',
		photo_url: '/assets/images/authors/andrey.jpg',
		description: 'FullStack разработчик',
	},
	{
		name: 'Илья Бондарев',
		description:
			'Студент магистратуры факультета креативных индустрий НИУ ВШЭ',
		position: 'Руководитель отдела Дизайна',
		photo_url: '/assets/images/authors/ilya.jpg',
	},
];

export const PROJECT_ASSISTANTS_LIST: ProjectAuthor[] = [
	{
		name: 'Кизяковский Георгий',
		description: 'Студент бакалавриата факультета политологии МГУ',
		position: 'Аналитик данных',
		photo_url: '/assets/images/authors/georgiy.jpg',
	},
];

export const publicLib = {
	PROJECT_AUTHORS_LIST,
	PROJECT_ASSISTANTS_LIST,
};
