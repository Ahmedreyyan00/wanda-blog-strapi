// import type { Core } from '@strapi/strapi';

export default {
  register() {},
  bootstrap({ strapi }) {
    const grantPublicPermissions = async () => {
      try {
        const role = await strapi.query('plugin::users-permissions.role').findOne({
          where: { type: 'public' },
        });
        if (!role) return;

        const permissionsToEnable = [
          'api::article.article.find',
          'api::article.article.findOne',
          'api::tag.tag.find',
          'api::tag.tag.findOne',
        ];

        for (const action of permissionsToEnable) {
          await strapi.service('plugin::users-permissions.role').updateRole(role.id, {
            permissions: { [action]: { enabled: true } },
          });
        }
      } catch (e) {
        // ignore if users-permissions plugin not installed yet
      }
    };

    grantPublicPermissions();
  },
};
