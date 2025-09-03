import minimist from 'minimist';
import { googleAuth } from '../../lib/Google/index.js';

export const getGoogleAuthCredentials = async (code?: string) => {
	if (!code) {
		console.log('Getting Google Auth URL');

		const url = googleAuth.generateAuthUrl({
			access_type: 'offline',
			scope: [
				'https://www.googleapis.com/auth/adwords',
			],
		});

		console.log(`Google Auth URL: ${url}`);
		console.log('Please visit the URL above to authenticate with Google then input callback="WITH_RETURNED_CODE"');

		return;
	}

	console.log('Getting Google Auth Credentials');

	const res = await googleAuth.getToken(code);

	console.log(`Google Auth Credentials: ${JSON.stringify(res.tokens)}`);
	console.log('Please save the credentials above to your .env file');
};

if (import.meta.url === `file://${process.argv[1]}`) {
	const args = minimist(process.argv.slice(2));
	const { code } = args;

	getGoogleAuthCredentials(code);
}