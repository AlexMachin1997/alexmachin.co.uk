import type { Project } from './projects.types';

export const projects: Project[] = [
	{
		title: 'TheOpenMovieDB Clone',
		description:
			"An ongoing side project recreating TheMovieDB's web app, with a React front end and a GraphQL API.",
		imageUrl: '/TheOpenMovieDB.jpg',
		links: [
			{
				href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-React-Example',
				title: 'React repository',
				icon: 'react'
			},
			{
				href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-GraphQL-Example',
				title: 'GraphQL repository',
				icon: 'graphql'
			}
		]
	},
	{
		title: 'Shopping List Assistant',
		description: 'A cross-platform mobile shopping list app built with React Native and Expo.',
		imageUrl: '/Shopping-Assistant.png',
		links: [
			{
				href: 'https://github.com/AlexMachin1997/Shopping-List-Assistant-With-Expo',
				title: 'React repository',
				icon: 'react'
			}
		]
	}
];
