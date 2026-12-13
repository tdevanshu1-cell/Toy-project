const userInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const htmlPreview = document.getElementById("preview");

function convertMarkdown() {
  const input = document.querySelector("#markdown-input").value;
  const lines = input.split("\n");
  let html = "";

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (line.startsWith("### ")) {
      line = "<h3>" + line.slice(4) + "</h3>";
    } else if (line.startsWith("## ")) {
      line = "<h2>" + line.slice(3) + "</h2>";
    } else if (line.startsWith("# ")) {
      line = "<h1>" + line.slice(2) + "</h1>";
    } else if (line.startsWith("> ")) {
      line = "<blockquote>" + line.slice(2) + "</blockquote>";
    }

    line = line.replace(
      /!\[([^\]]*)\]\(([^)]+)\)/g,
      '<img alt="$1" src="$2">'
    );
    line = line.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2">$1</a>'
    );

    line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    line = line.replace(/__(.+?)__/g, "<strong>$1</strong>");
    line = line.replace(/\*(.+?)\*/g, "<em>$1</em>");
    line = line.replace(/_(.+?)_/g, "<em>$1</em>");

    html += line;
  }

  document.querySelector("#html-output").textContent = html;
  document.querySelector("#preview").innerHTML = html;

  return html;
}

document
  .querySelector("#markdown-input")
  .addEventListener("input", convertMarkdown);