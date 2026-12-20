module.exports = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Disallow comments in source code' },
    schema: [],
    messages: { noComments: 'Comments are not allowed. Name things so the code explains itself.' },
  },
  create(context) {
    return {
      Program() {
        context.sourceCode
          .getAllComments()
          .filter((comment) => !comment.value.startsWith('/ <reference'))
          .forEach((comment) => {
            context.report({ loc: comment.loc, messageId: 'noComments' });
          });
      },
    };
  },
};
