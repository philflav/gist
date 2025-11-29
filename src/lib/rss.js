import Parser from 'rss-parser';

const parser = new Parser();

export async function fetchFeed(url) {
    try {
        const feed = await parser.parseURL(url);
        return {
            title: feed.title,
            description: feed.description,
            items: feed.items.map(item => ({
                title: item.title,
                link: item.link,
                pubDate: item.pubDate,
                contentSnippet: item.contentSnippet,
                content: item.content,
                guid: item.guid || item.link,
            })),
        };
    } catch (error) {
        console.error(`Error fetching feed ${url}:`, error);
        return null;
    }
}
