export type ProjectIconName = 'react' | 'graphql';

export type ProjectLink = {
	href: string;
	title: string;
	icon: ProjectIconName;
};

export type Project = {
	title: string;
	description: string;
	imageUrl: string;
	links: ProjectLink[];
};
