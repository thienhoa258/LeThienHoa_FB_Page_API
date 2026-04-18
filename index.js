require('dotenv').config();
const express = require('express');
const axios = require('axios');
const swaggerUi = require('swagger-ui-express'); 

const app = express();
app.use(express.json());

const FB_GRAPH_URL = process.env.FB_GRAPH_URL;
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;

const handleFbError = (res, error) => {
    const status = error.response ? error.response.status : 500;
    const data = error.response ? error.response.data : { message: error.message };
    res.status(status).json(data);
};


const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'BÀI TẬP FACEBOOK API - PAGE API',
        version: '1.0.0',
    },
    tags: [{ name: 'Page API', description: 'Endpoints cho Page Graph API (/{page-id}/...)' }],
    paths: {
        '/api/page/{pageId}': {
            get: { tags: ['Page API'], summary: 'Lấy thông tin Page', parameters: [{ name: 'pageId', in: 'path', required: true, schema: { type: 'string' } }] }
        },
        '/api/page/{pageId}/posts': {
            get: { tags: ['Page API'], summary: 'Lấy danh sách bài viết', parameters: [{ name: 'pageId', in: 'path', required: true, schema: { type: 'string' } }] },
            post: { 
                tags: ['Page API'], summary: 'Tạo bài viết', 
                parameters: [{ name: 'pageId', in: 'path', required: true, schema: { type: 'string' } }],
                requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { message: { type: 'string' } } } } } }
            }
        },
        '/api/page/post/{postId}': {
            delete: { tags: ['Page API'], summary: 'Xóa bài viết', parameters: [{ name: 'postId', in: 'path', required: true, schema: { type: 'string' } }] }
        },
        '/api/page/{pageId}/insights': {
            get: { tags: ['Page API'], summary: 'Lấy insights', parameters: [{ name: 'pageId', in: 'path', required: true, schema: { type: 'string' } }] }
        },
        '/api/page/post/{postId}/comments': {
            get: { tags: ['Page API'], summary: 'Lấy bình luận', parameters: [{ name: 'postId', in: 'path', required: true, schema: { type: 'string' } }] }
        },
        '/api/page/post/{postId}/likes': {
            get: { tags: ['Page API'], summary: 'Lấy lượt thích', parameters: [{ name: 'postId', in: 'path', required: true, schema: { type: 'string' } }] }
        }
    }
};


app.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocument));



app.get('/api/page/:pageId', async (req, res) => {
    try {
        const response = await axios.get(`${FB_GRAPH_URL}/${req.params.pageId}`, {
            params: { access_token: PAGE_ACCESS_TOKEN, fields: 'id,name,about,followers_count' }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.get('/api/page/:pageId/posts', async (req, res) => {
    try {
        const response = await axios.get(`${FB_GRAPH_URL}/${req.params.pageId}/posts`, {
            params: { access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.post('/api/page/:pageId/posts', async (req, res) => {
    try {
        const response = await axios.post(`${FB_GRAPH_URL}/${req.params.pageId}/feed`, null, {
            params: { message: req.body.message, access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.delete('/api/page/post/:postId', async (req, res) => {
    try {
        const response = await axios.delete(`${FB_GRAPH_URL}/${req.params.postId}`, {
            params: { access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.get('/api/page/:pageId/insights', async (req, res) => {
    try {
        const response = await axios.get(`${FB_GRAPH_URL}/${req.params.pageId}/insights`, {
            params: { metric: 'page_impressions', access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.get('/api/page/post/:postId/comments', async (req, res) => {
    try {
        const response = await axios.get(`${FB_GRAPH_URL}/${req.params.postId}/comments`, {
            params: { access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});

app.get('/api/page/post/:postId/likes', async (req, res) => {
    try {
        const response = await axios.get(`${FB_GRAPH_URL}/${req.params.postId}/likes`, {
            params: { access_token: PAGE_ACCESS_TOKEN }
        });
        res.json(response.data);
    } catch (error) { handleFbError(res, error); }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(` Server đang chạy tại: http://localhost:${PORT}`);
});