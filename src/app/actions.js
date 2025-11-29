'use server';

import { fetchFeed } from '../lib/rss';
import { summarizeText } from '../lib/llm';

export async function getFeed(url) {
    return await fetchFeed(url);
}

export async function getSummary(text, maxWords) {
    return await summarizeText(text, maxWords);
}
