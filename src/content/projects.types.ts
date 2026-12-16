import type { ComponentType } from 'react';

import type { IconProps } from '~/components/icons/icons.types';

export type ProjectLink = {
	href: string;
	title: string;
	Icon: ComponentType<IconProps>;
};

export type Project = {
	title: string;
	description: string;
	imageUrl: string;
	links: ProjectLink[];
};
