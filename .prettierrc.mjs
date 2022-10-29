module.exports = {
  plugins: [require.resolve('prettier-plugin-astro')],
  overrides: [
    {
      "printWidth": 80,
      "tabWidth": 2,
      "semi": true,
      "singleQuote": true,
      "trailingComma": "none",
      "bracketSpacing": true,
      "arrowParens": "avoid"
    }
  ]
}
