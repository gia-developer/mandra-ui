const noComments = require('./rules/no-comments');

module.exports = {
  meta: { name: 'mandra' },
  rules: {
    'no-comments': noComments,
  },
};
