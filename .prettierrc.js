module.exports = {
  singleQuote: true,
  trailingComma: 'all',
  endOfLine: 'auto',
  quoteProps: 'consistent',
  importOrder: ['^[./]'],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  importOrderParserPlugins: ['typescript', 'decorators-legacy', 'jsx', 'tsx'],
  plugins: [],
};
