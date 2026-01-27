export default {
	preset: 'ts-jest/presets/default-esm',
	testEnvironment: 'node',
	extensionsToTreatAsEsm: ['.ts'],
	testPathIgnorePatterns: ['/node_modules/'],
	moduleNameMapper: {
		'^(\\.{1,2}/.*)\\.js$': '$1',
	},
	transform: {
		'^.+\\.tsx?$': [
			'ts-jest',
			{
				useESM: true,
				tsconfig: {
					module: 'NodeNext',
					moduleResolution: 'NodeNext',
					esModuleInterop: true,
				},
			},
		],
	},
	collectCoverage: true,
	coverageDirectory: 'coverage',
	coverageProvider: 'v8',
};