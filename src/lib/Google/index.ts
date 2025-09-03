import { google } from 'googleapis';
import { GoogleAdsApi } from 'google-ads-api';
import dotenv from 'dotenv';

dotenv.config();

export const googleAuth = new google.auth.OAuth2(
	process.env.GOOGLE_OATH_CLIENT_ID,
	process.env.GOOGLE_OATH_CLIENT_SECRET,
	`http://localhost:3000/auth/google/callback`,
);

export const googleAdsClient = new GoogleAdsApi({
	client_id: process.env.GOOGLE_OATH_CLIENT_ID || '',
	client_secret: process.env.GOOGLE_OATH_CLIENT_SECRET || '',
	developer_token: process.env.GOOGLE_ADS_DEVELOPER_TOKEN || '',
});
