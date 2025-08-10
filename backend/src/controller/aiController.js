import aiServices from '../services/aiServices.js';

export const getReview = async (req, res) => {
    const code = req.body.code;

    if (!code) {
        return res.status(400).send("Prompt is required");
    }

    const response = await aiService(code);

    res.send(response);
};

import aiService from '../services/aiServices.js';

export async function reviewCode(req, res) {
    try {
        const { prompt } = req.body;
        const output = await aiService(prompt);
        res.json({ result: output });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Something went wrong' });
    }
}
