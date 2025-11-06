const cssStyle = `
  body { font-family: Arial, sans-serif; background-color: #f4f4f4; color: #333; padding: 20px; }
  h1 { color: #007bff; }
  ul { list-style-type: none; padding: 0; }
  li { background: #fff; margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
  form { max-width: 400px; margin: 20px 0; }
  input[type="text"], input[type="submit"] { padding: 10px; margin: 5px 0; width: 100%; box-sizing: border-box; }
  input[type="submit"] { background-color: #007bff; color: white; border: none; cursor: pointer; }
  input[type="submit"]:hover { background-color: #0056b3; }
`;

function renderHTML(title, body) {
  return `<!DOCTYPE html>
  <html lang="pl">
  <head><title>${title}</title><style>${cssStyle}</style></head>
  <body>
    ${body}
  </body>
  </html>`;
}

module.exports = { cssStyle, renderHTML };
