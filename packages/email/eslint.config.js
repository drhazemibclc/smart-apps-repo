import baseConfig from '@smart/eslint-config/base';
import reactConfig from '@smart/eslint-config/react';

/** @type {import('typescript-eslint').Config} */
export default [
	{
		ignores: ['dist/**'],
	},
	...baseConfig,
	...reactConfig,
];
