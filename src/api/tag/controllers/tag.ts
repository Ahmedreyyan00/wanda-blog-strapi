/**
 * tag controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::tag.tag', ({ strapi }) => ({
  // Get all tags with article counts
  async findMany(ctx) {
    try {
      const { locale = 'en' } = ctx.query;
      
      const tags = await strapi.db.query('api::tag.tag').findMany({
        where: {
          locale,
          publishedAt: { $notNull: true }
        },
        populate: {
          articles: {
            where: {
              publishedAt: { $notNull: true }
            },
            count: true
          }
        },
        orderBy: { name: 'asc' }
      });

      // Add article count to each tag
      const tagsWithCounts = tags.map(tag => ({
        ...tag,
        articleCount: tag.articles?.count || 0
      }));

      return { data: tagsWithCounts };
    } catch (error) {
      return ctx.badRequest('Error fetching tags', { error: error.message });
    }
  },

  // Get tag by slug
  async findBySlug(ctx) {
    try {
      const { slug } = ctx.params;
      const { locale = 'en' } = ctx.query;

      const tag = await strapi.db.query('api::tag.tag').findOne({
        where: {
          slug,
          locale,
          publishedAt: { $notNull: true }
        },
        populate: {
          articles: {
            where: {
              publishedAt: { $notNull: true }
            },
            populate: {
              featuredImage: true,
              seo: true
            },
            orderBy: { publishedAt: 'desc' }
          }
        }
      });

      if (!tag) {
        return ctx.notFound('Tag not found');
      }

      return { data: tag };
    } catch (error) {
      return ctx.badRequest('Error fetching tag', { error: error.message });
    }
  },

  // Get popular tags (most used tags)
  async findPopular(ctx) {
    try {
      const { locale = 'en', limit = 10 } = ctx.query;

      const tags = await strapi.db.query('api::tag.tag').findMany({
        where: {
          locale,
          publishedAt: { $notNull: true }
        },
        populate: {
          articles: {
            where: {
              publishedAt: { $notNull: true }
            },
            count: true
          }
        },
        orderBy: { articles: { count: 'desc' } },
        limit: parseInt(limit as any)
      });

      // Filter tags that have at least one article and add count
      const popularTags = tags
        .filter(tag => tag.articles?.count > 0)
        .map(tag => ({
          ...tag,
          articleCount: tag.articles?.count || 0
        }));

      return { data: popularTags };
    } catch (error) {
      return ctx.badRequest('Error fetching popular tags', { error: error.message });
    }
  }
}));


