const markupInput = document.querySelector('#markdown-input');
const htmlOutput = document.querySelector('#html-output');
const preview = document.querySelector('#preview');

function convertMarkdown() {
  const lines = markupInput.value.split('\n');
  const convertedLines = lines.map((line) => {
    if (line.startsWith('> **') && line.endsWith('**')) {
      const quoteText = line.slice(4, -2).replace(/\*(.*?)\*/g, '<em>$1</em>');
      return `<blockquote><strong>${quoteText}</strong></blockquote>`;
    }
    if (line.startsWith('> ')) {
      return `<blockquote>${line.slice(2)}</blockquote>`;
    }
    if (line.startsWith('![') && line.endsWith(')')) {
      const altStart = line.indexOf('[');
      const altEnd = line.indexOf(']');
      const srcStart = line.indexOf('(');
      const srcEnd = line.indexOf(')');

      const altText = line.slice(altStart + 1, altEnd);
      const imageSource = line.slice(srcStart + 1, srcEnd);

      return `<img alt="${altText}" src="${imageSource}">`;
    }
    if (line.startsWith('[') && line.endsWith(')')) {
      const textStart = line.indexOf('[');
      const textEnd = line.indexOf(']');
      const urlStart = line.indexOf('(');
      const urlEnd = line.indexOf(')');

      const linkText = line.slice(textStart + 1, textEnd);
      const url = line.slice(urlStart + 1, urlEnd);

      return `<a href="${url}">${linkText}</a>`;
    }
    if (line.startsWith('![') && line.endsWith(')')) {
      return `<img alt="${altText}" src="${imageSource}">`;
    }
    if (
      (line.startsWith('# **') && line.endsWith('**')) ||
      (line.startsWith('# __') && line.endsWith('__'))
    ) {
      return `<h1><strong>${line.slice(4, -2)}</strong></h1>`;
    }

    if (line.startsWith('__') && line.endsWith('__')) {
      return `<strong>${line.slice(2, -2)}</strong>`;
    }
    if (line.startsWith('_') && line.endsWith('_')) {
      return `<em>${line.slice(1, -1)}</em>`;
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return `<strong>${line.slice(2, -2)}</strong>`;
    }
    if (line.startsWith('*') && line.endsWith('*')) {
      return `<em>${line.slice(1, -1)}</em>`;
    }

    if (line.startsWith('### ')) {
      return `<h3>${line.slice(4)}</h3>`;
    }
    if (line.startsWith('## ')) {
      return `<h2>${line.slice(3)}</h2>`;
    }
    if (line.startsWith('# ')) {
      console.log(line.slice(2));
      return `<h1>${line.slice(2)}</h1>`;
    }

    return line;
  });
  return convertedLines.join('');
}

function populateHtml(value) {
  htmlOutput.textContent = value;
  preview.innerHTML = value;
}

function handleChange(event) {
  const htmlContent = convertMarkdown();
  populateHtml(htmlContent);
}

markupInput.addEventListener('input', handleChange);
