import type { Schema, Struct } from '@strapi/strapi';

export interface SeoSeoMeta extends Struct.ComponentSchema {
  collectionName: 'components_seo_meta';
  info: {
    description: 'SEO fields for articles';
    displayName: 'SEO Meta';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaKeywords: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'seo.seo-meta': SeoSeoMeta;
    }
  }
}
