export type ThemeName = 'light' | 'dark';

export type TypeScale =
	| 'display'
	| 'h1'
	| 'h2'
	| 'h3'
	| 'body'
	| 'body-lg'
	| 'label'
	| 'meta'
	| 'mono';

export type SpacingToken = '2' | '4' | '8' | '12' | '16' | '24' | '32' | '48' | '64';

export type RadiusToken = 'sm' | 'md' | 'lg' | 'full';

export type ElevationToken = 'e0' | 'e1' | 'e2' | 'e3';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export type ButtonSize = 'sm' | 'md';

/**
 * Product role names. Map these onto IdP groups in product code.
 * Groups live on the IdP. This is not a permissions collection.
 */
export type AppRole = never;
