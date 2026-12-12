// @ts-check
// neverthrow Result / ResultAsync를 반환하는 호출을 버리는 문장을 찾는다.
// eslint-plugin-neverthrow를 대신한다 (ESLint 10의 sourceCode.parserServices 사용).

const RESULT_NAMES = new Set(['Ok', 'Err', 'ResultAsync'])

/** @param {import('typescript').Type} type */
const isResultType = (type) =>
  type.isUnion()
    ? type.types.some((t) => isResultType(t))
    : RESULT_NAMES.has(type.getSymbol()?.getName() ?? type.aliasSymbol?.getName() ?? '')

/** @type {import('eslint').Rule.RuleModule} */
export const mustUseResult = {
  meta: {
    type: 'problem',
    docs: { description: 'Result/ResultAsync는 match, andThen, map 등으로 소비한다.' },
    messages: { unused: '반환된 Result를 소비한다 (match, andThen, map, 반환, 대입).' },
    schema: [],
  },
  create(context) {
    const services = context.sourceCode.parserServices
    const getType = services && 'getTypeAtLocation' in services ? services.getTypeAtLocation : undefined
    return getType
      ? {
          /** @param {any} node */
          ExpressionStatement(node) {
            const expr = node.expression.type === 'AwaitExpression' ? node.expression.argument : node.expression
            const relevant = expr.type === 'CallExpression' || expr.type === 'NewExpression'
            relevant && isResultType(getType(expr)) && context.report({ node, messageId: 'unused' })
          },
        }
      : {}
  },
}

export default { rules: { 'must-use-result': mustUseResult } }
