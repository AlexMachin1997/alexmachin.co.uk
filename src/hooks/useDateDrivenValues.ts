import { useEffect, useState } from 'react';

import { getDateDrivenValues } from '~/utils/dateDrivenValues';
import type { DateDrivenValues } from '~/utils/dateDrivenValues.types';

/**
 * The page is prerendered, so its HTML carries the values from the day it was built. Hydrate with
 * those same values (anything else is a hydration mismatch), then switch to the visitor's date.
 */
export const useDateDrivenValues = (buildTimeValues: DateDrivenValues): DateDrivenValues => {
	const [values, setValues] = useState(buildTimeValues);

	useEffect(() => {
		setValues(getDateDrivenValues(new Date()));
	}, []);

	return values;
};
