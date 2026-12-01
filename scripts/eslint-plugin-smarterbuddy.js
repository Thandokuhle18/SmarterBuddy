const noDangerousHtml = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { forbidden: 'Do not use dangerouslySetInnerHTML.' },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name === 'dangerouslySetInnerHTML')
          context.report({ node, messageId: 'forbidden' });
      },
    };
  },
};

const noWildcardSelect = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { forbidden: 'Name selected columns explicitly.' },
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.type !== 'MemberExpression' || node.callee.property.name !== 'select')
          return;
        if (node.arguments[0]?.type === 'Literal' && node.arguments[0].value === '*') {
          context.report({ node, messageId: 'forbidden' });
        }
      },
    };
  },
};

export default {
  rules: { 'no-dangerous-html': noDangerousHtml, 'no-wildcard-select': noWildcardSelect },
};
