import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../app.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Message } from '../models/Message.js';
import { Setting } from '../models/Setting.js';
import { seedIfEmpty, DEFAULT_PROJECTS, DEFAULT_SKILLS } from '../seed/seedData.js';

let mongod;
let app;

before(async () => {
  process.env.JWT_SECRET = 'test_jwt_secret_key_for_ci';
  process.env.ADMIN_EMAIL = 'admin@test.dev';
  process.env.ADMIN_PASSWORD = 'StrongTestPassword!1';
  process.env.CORS_ORIGIN = 'http://localhost:5173';

  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  app = createApp();
});

after(async () => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
});

beforeEach(async () => {
  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Message.deleteMany({}),
    Setting.deleteMany({}),
  ]);
  await seedIfEmpty();
});

async function getAdminToken() {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@test.dev', password: 'StrongTestPassword!1' });
  assert.equal(res.status, 200);
  assert.ok(res.body.token);
  return res.body.token;
}

test('GET /api/health returns connected status', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.database, 'connected');
});

test('seedIfEmpty is idempotent and GET /api/projects filters by category and featured', async () => {
  const secondSeed = await seedIfEmpty();
  assert.equal(secondSeed.projectsSeeded, 0);
  assert.equal(secondSeed.skillsSeeded, 0);

  const allRes = await request(app).get('/api/projects');
  assert.equal(allRes.status, 200);
  assert.equal(allRes.body.length, DEFAULT_PROJECTS.length);

  const feRes = await request(app).get('/api/projects?category=Frontend');
  assert.equal(feRes.status, 200);
  assert.ok(feRes.body.length > 0);
  assert.ok(feRes.body.every((p) => p.category === 'Frontend'));

  const featuredRes = await request(app).get('/api/projects?featured=true');
  assert.equal(featuredRes.status, 200);
  assert.ok(featuredRes.body.every((p) => p.featured === true));
});

test('GET /api/skills returns seeded skills', async () => {
  const res = await request(app).get('/api/skills');
  assert.equal(res.status, 200);
  assert.equal(res.body.length, DEFAULT_SKILLS.length);
});

test('Auth protects admin endpoints and issues valid JWT', async () => {
  const unauthRes = await request(app).post('/api/projects').send({ title: 'Blocked' });
  assert.equal(unauthRes.status, 401);

  const badLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@test.dev', password: 'wrong' });
  assert.equal(badLogin.status, 401);

  const token = await getAdminToken();
  const verifyRes = await request(app)
    .get('/api/auth/verify')
    .set('Authorization', `Bearer ${token}`);
  assert.equal(verifyRes.status, 200);
  assert.equal(verifyRes.body.valid, true);
});

test('Admin can create, update, and delete projects', async () => {
  const token = await getAdminToken();

  const createRes = await request(app)
    .post('/api/projects')
    .set('Authorization', `Bearer ${token}`)
    .send({
      title: 'AI Resume Matcher',
      summary: 'Matches resumes to job descriptions.',
      description: 'Full-stack tool built with React, Express, and MongoDB.',
      techStack: 'React, Express, MongoDB',
      category: 'Full-Stack',
      featured: true,
    });
  assert.equal(createRes.status, 201);
  assert.deepEqual(createRes.body.techStack, ['React', 'Express', 'MongoDB']);
  const id = createRes.body._id;

  const updateRes = await request(app)
    .put(`/api/projects/${id}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ title: 'AI Resume Matcher v2' });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.title, 'AI Resume Matcher v2');

  const deleteRes = await request(app)
    .delete(`/api/projects/${id}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(deleteRes.status, 200);

  const missingRes = await request(app)
    .delete(`/api/projects/${id}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(missingRes.status, 404);
});

test('Admin skill CRUD handles duplicates cleanly', async () => {
  const token = await getAdminToken();

  const createRes = await request(app)
    .post('/api/skills')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'TypeScript', category: 'Frontend', level: 'Intermediate', order: 20 });
  assert.equal(createRes.status, 201);

  const dupRes = await request(app)
    .post('/api/skills')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'TypeScript', category: 'Frontend', level: 'Advanced' });
  assert.equal(dupRes.status, 409);

  const updateRes = await request(app)
    .put(`/api/skills/${createRes.body._id}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ level: 'Advanced' });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.level, 'Advanced');

  const delRes = await request(app)
    .delete(`/api/skills/${createRes.body._id}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(delRes.status, 200);
});

test('Public contact submission validates input and admin manages inbox', async () => {
  const badRes = await request(app).post('/api/contact').send({
    name: 'Recruiter',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Test',
  });
  assert.equal(badRes.status, 400);

  const createRes = await request(app).post('/api/contact').send({
    name: 'Alex Recruiter',
    email: 'alex@company.com',
    subject: 'Internship Interview',
    message: 'Would love to chat about your portfolio!',
  });
  assert.equal(createRes.status, 201);
  const msgId = createRes.body.id;

  const unauthInbox = await request(app).get('/api/contact');
  assert.equal(unauthInbox.status, 401);

  const token = await getAdminToken();
  const inboxRes = await request(app)
    .get('/api/contact')
    .set('Authorization', `Bearer ${token}`);
  assert.equal(inboxRes.status, 200);
  assert.equal(inboxRes.body.length, 1);
  assert.equal(inboxRes.body[0].isRead, false);

  const readRes = await request(app)
    .patch(`/api/contact/${msgId}/read`)
    .set('Authorization', `Bearer ${token}`)
    .send({ isRead: true });
  assert.equal(readRes.status, 200);
  assert.equal(readRes.body.isRead, true);

  const delRes = await request(app)
    .delete(`/api/contact/${msgId}`)
    .set('Authorization', `Bearer ${token}`);
  assert.equal(delRes.status, 200);
});

test('Settings API returns default sample resume and supports admin PDF & URL updates', async () => {
  const defaultRes = await request(app).get('/api/settings');
  assert.equal(defaultRes.status, 200);
  assert.equal(defaultRes.body.resumeUrl, '/resume.pdf');
  assert.equal(defaultRes.body.hasUploadedPdf, false);

  const unauthPut = await request(app)
    .put('/api/settings')
    .send({ resumeUrl: 'https://example.com/resume.pdf' });
  assert.equal(unauthPut.status, 401);

  const token = await getAdminToken();

  // Upload a tiny valid PDF data URL
  const pdfSampleBase64 = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF').toString('base64');
  const uploadRes = await request(app)
    .put('/api/settings')
    .set('Authorization', `Bearer ${token}`)
    .send({
      resumePdfDataUrl: `data:application/pdf;base64,${pdfSampleBase64}`,
      resumeFileName: 'khadhar_cv.pdf',
    });
  assert.equal(uploadRes.status, 200);
  assert.equal(uploadRes.body.resumeUrl, '/api/settings/resume');
  assert.equal(uploadRes.body.hasUploadedPdf, true);

  const downloadRes = await request(app).get('/api/settings/resume');
  assert.equal(downloadRes.status, 200);
  assert.equal(downloadRes.headers['content-type'], 'application/pdf');

  // Update back to an external URL
  const urlRes = await request(app)
    .put('/api/settings')
    .set('Authorization', `Bearer ${token}`)
    .send({ resumeUrl: 'https://drive.google.com/file/d/sample/view' });
  assert.equal(urlRes.status, 200);
  assert.equal(urlRes.body.resumeUrl, 'https://drive.google.com/file/d/sample/view');
  assert.equal(urlRes.body.hasUploadedPdf, false);
});

test('JWT verification rejects wrong audience/issuer and rate limiter blocks 6th failed login', async () => {
  const wrongClaimsToken = jwt.sign(
    { email: 'admin@test.dev', role: 'admin' },
    process.env.JWT_SECRET,
    { algorithm: 'HS256', issuer: 'wrong-issuer', audience: 'portfolio-admin' }
  );

  const rejectRes = await request(app)
    .get('/api/auth/verify')
    .set('Authorization', `Bearer ${wrongClaimsToken}`);
  assert.equal(rejectRes.status, 401);

  const attackerIp = '203.0.113.99';
  for (let i = 0; i < 5; i += 1) {
    const attempt = await request(app)
      .post('/api/auth/login')
      .set('X-Forwarded-For', attackerIp)
      .send({ email: 'admin@test.dev', password: 'bad-password' });
    assert.equal(attempt.status, 401);
  }

  const blocked = await request(app)
    .post('/api/auth/login')
    .set('X-Forwarded-For', attackerIp)
    .send({ email: 'admin@test.dev', password: 'StrongTestPassword!1' });
  assert.equal(blocked.status, 429);
  assert.ok(blocked.headers['retry-after']);
});
