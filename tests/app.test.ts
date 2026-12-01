import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// TODO: Write tests for the add endpoint
// ============================================================
describe('GET /api/v1/add', () => {
  // sum of a and b
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10', b: '5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 10 });
  });

  // negative
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-10', b: '-5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -10 });
  });

  // missing a and b
  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  // letters/symbols
  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'hunter', b: '>>' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  // difference of a and b
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: '5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  // negative
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-10', b: '-5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  // missing a and b
  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  // letters/symbols
  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: 'hunter', b: '>>' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  // product of a and b
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10', b: '5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 50 });
  });

  // negative
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-10', b: '-5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 50 });
  });

  // missing a and b
  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  // letters/symbols
  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: 'hunter', b: '>>' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  // quotient of a and b
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2 });
  });

  // negative
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '-10', b: '-5' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2 });
  });

  // missing a and b
  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  // letters/symbols
  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'hunter', b: '>>' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  // div by 0
  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '0' }); // b = 0

    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});