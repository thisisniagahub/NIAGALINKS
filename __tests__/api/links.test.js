import { createMocks } from 'node-mocks-http';
import handler from '../../pages/api/links/index';

// Mock dependencies
jest.mock('@/lib/serverAuth');
jest.mock('@/lib/db');
jest.mock('@/lib/logger');

describe('/api/links', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/links', () => {
    it('should create a new link successfully', async () => {
      const { req, res } = createMocks({
        method: 'POST',
        body: {
          title: 'Test Link',
          url: 'https://example.com',
          isSocial: false,
        },
      });

      // Mock serverAuth to return a user
      const { serverAuth } = require('@/lib/serverAuth');
      serverAuth.mockResolvedValue({
        currentUser: { id: 'user123', name: 'Test User' },
      });

      // Mock database
      const { db } = require('@/lib/db');
      db.link.count.mockResolvedValue(0);
      db.link.create.mockResolvedValue({
        id: 'link123',
        title: 'Test Link',
        url: 'https://example.com',
        userId: 'user123',
        isSocial: false,
      });

      await handler(req, res);

      expect(res._getStatusCode()).toBe(201);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(true);
      expect(data.data.title).toBe('Test Link');
    });

    it('should return 401 if user is not authenticated', async () => {
      const { req, res } = createMocks({
        method: 'POST',
        body: {
          title: 'Test Link',
          url: 'https://example.com',
        },
      });

      const { serverAuth } = require('@/lib/serverAuth');
      serverAuth.mockResolvedValue({ currentUser: null });

      await handler(req, res);

      expect(res._getStatusCode()).toBe(401);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(false);
      expect(data.error).toBe('Authentication required');
    });

    it('should return 400 for invalid link data', async () => {
      const { req, res } = createMocks({
        method: 'POST',
        body: {
          title: '', // Invalid: empty title
          url: 'invalid-url', // Invalid: not a proper URL
        },
      });

      await handler(req, res);

      expect(res._getStatusCode()).toBe(400);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(false);
    });
  });

  describe('GET /api/links', () => {
    it('should return links for a user', async () => {
      const { req, res } = createMocks({
        method: 'GET',
        query: { userId: 'user123' },
      });

      const { db } = require('@/lib/db');
      db.link.findMany.mockResolvedValue([
        {
          id: 'link1',
          title: 'Link 1',
          url: 'https://example1.com',
          userId: 'user123',
        },
        {
          id: 'link2',
          title: 'Link 2',
          url: 'https://example2.com',
          userId: 'user123',
        },
      ]);

      await handler(req, res);

      expect(res._getStatusCode()).toBe(200);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(true);
      expect(data.data).toHaveLength(2);
    });

    it('should return 400 if userId is missing', async () => {
      const { req, res } = createMocks({
        method: 'GET',
        query: {},
      });

      await handler(req, res);

      expect(res._getStatusCode()).toBe(400);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(false);
    });
  });

  describe('PUT /api/links', () => {
    it('should update link order successfully', async () => {
      const { req, res } = createMocks({
        method: 'PUT',
        body: {
          links: [{ id: 'link1' }, { id: 'link2' }],
        },
      });

      const { serverAuth } = require('@/lib/serverAuth');
      serverAuth.mockResolvedValue({
        currentUser: { id: 'user123' },
      });

      const { db } = require('@/lib/db');
      db.link.findMany.mockResolvedValue([{ id: 'link1' }, { id: 'link2' }]);
      db.link.update.mockResolvedValue({});

      await handler(req, res);

      expect(res._getStatusCode()).toBe(200);
      const data = JSON.parse(res._getData());
      expect(data.success).toBe(true);
    });
  });
});
