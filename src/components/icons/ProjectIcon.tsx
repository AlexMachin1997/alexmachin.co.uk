import { GraphQLIcon } from './GraphQLIcon';
import { ReactLogoIcon } from './ReactLogoIcon';
import type { ProjectIconProps } from './ProjectIcon.types';

export const ProjectIcon = ({ icon }: ProjectIconProps) => {
	switch (icon) {
		case 'react':
			return <ReactLogoIcon size={48} />;
		case 'graphql':
			return <GraphQLIcon size={48} />;
	}
};
