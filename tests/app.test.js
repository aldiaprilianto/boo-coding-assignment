const request = require('supertest');
const app = require('../app');
const { disconnectDB } = require('../config/db');

describe('API Integration Tests', () => {
    let pid, uid, cid;

    afterAll(async () => {
        await disconnectDB();
    });

    test('should create profile', async () => {
        const res = await request(app)
            .post('/profile')
            .send({
                name: "Test User",
                description: "testing description",
                mbti: "INFJ"
            });
        expect(res.status).toBe(201);
        pid = res.body._id;
    });

    test('should get default profile', async () => {
        const res = await request(app).get('/profile/default');
        expect(res.status).toBe(200);
    });

    test('should create user', async () => {
        const res = await request(app)
            .post('/api/users')
            .send({ name: "tester1" });
        expect(res.status).toBe(200);
        uid = res.body._id;
    });

    test('should add comment', async () => {
        const res = await request(app)
            .post('/api/comments')
            .send({
                profileId: pid,
                userId: uid,
                text: "this is a test comment",
                mbti: "INFJ"
            });
        expect(res.status).toBe(201);
        cid = res.body._id;
    });

    test('should filter comments', async () => {
        const res = await request(app)
            .get(`/api/comments?profileId=${pid}&mbti=INFJ`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    test('should toggle vote', async () => {
        // like
        const res1 = await request(app)
            .post(`/api/comments/${cid}/vote`)
            .send({ userId: uid });
        expect(res1.body.likes).toBe(1);

        // unlike
        const res2 = await request(app)
            .post(`/api/comments/${cid}/vote`)
            .send({ userId: uid });
        expect(res2.body.likes).toBe(0);
    });
});
