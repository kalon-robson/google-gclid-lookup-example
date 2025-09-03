import axios from "axios";
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const googleAdsId = process.env.TARGET_GOOGLE_ADS_ID

const makeGoogleAdsQuery = async (url: string, query: string) => {
	try {
		const accessHeaders = {
			Authorization: `Bearer ${process.env.GOOGLE_OAUTH_TOKEN}`,
			'Content-Type': 'application/json',
			'developer-token': process.env.GOOGLE_ADS_DEVELOPER_TOKEN,
		};

		return await axios.post(url, { query }, { headers: accessHeaders });
	} catch (err) {
		console.error(JSON.stringify(err, null, 2));
		throw new Error(`${err}`);
	}
};

const main = async (): Promise<void> => {
	const viewClicks = await makeGoogleAdsQuery(
		`https://googleads.googleapis.com/v19/customers/${googleAdsId}/googleAds:search`,
		`
			SELECT click_view.ad_group_ad, click_view.area_of_interest.city, click_view.area_of_interest.country, click_view.area_of_interest.metro, click_view.area_of_interest.most_specific, click_view.area_of_interest.region, click_view.campaign_location_target, click_view.gclid, click_view.keyword, click_view.keyword_info.match_type, click_view.keyword_info.text, click_view.location_of_presence.city, click_view.location_of_presence.country, click_view.location_of_presence.metro, click_view.location_of_presence.most_specific, click_view.location_of_presence.region, click_view.page_number, click_view.resource_name, click_view.user_list, segments.click_type, segments.date, segments.device, segments.ad_network_type, customer.id
			FROM click_view 
			WHERE segments.date = '2025-09-02'
			LIMIT 100
	`
	);

	console.log(JSON.stringify(viewClicks.data, null, 2));
	fs.writeFileSync('output.json', JSON.stringify(viewClicks.data, null, 2));

	if (viewClicks.data.length === 10) {
		console.warn('result length matches limit set. Some records might be omitted')
	}

};

main().catch((error) => {
	console.error(error);
});
