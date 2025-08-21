const axios = require('axios');
require('dotenv').config();

const News = require('../models/News');


const fetchNewsFeed = async (category, q) => {
    const apiKey = process.env.NEWS_API;

    if (category && q) {
        const { data } = await axios(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&q=${q}&apiKey=${apiKey}`)
        if (data) {
            return data.articles;
        } else {
            return [];
        }
    }

    const { data } = await axios(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`)
    if (data) {
        // console.log(data.articles);
        return data.articles;
    } else {
        return [];
    }
}

class NewsController {
    static async getNews(req, res) {
        try {
            const { category, q } = req.query;

            // Implement filtering logic based on category
            if (category || q) {
                const news = await fetchNewsFeed(category, q);
                if (news) {
                    for (const article of news) {
                        const { title, description, url, urlToImage, publishedAt } = article;
                        const savednews = await News.create({ title, description, url, urlToImage, publishedAt });
                        console.log(savednews);
                        res.json({ message: 'News saved successfully', article: savednews });
                    }
                    
                } else {
                    res.json({ message: 'No news found' });
                }
            }
            const news = await fetchNewsFeed();
            res.json(news);
        } catch (error) {
            res.json(error);
        }
    }
    static async getFilteredNews(req) {
        const { category, q } = req.query;

        // Implement filtering logic based on category
        if (category) {
            const news = await fetchNewsFeed({ category, q });

            res.json(news);
        } else {
            res.json({ message: 'No category provided' });
        }



    }
}

module.exports = NewsController;

