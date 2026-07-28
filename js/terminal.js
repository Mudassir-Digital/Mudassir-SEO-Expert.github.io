/**
 * INTERACTIVE TERMINAL SIMULATOR
 * Types out skills json object and responds to terminal actions
 */

(function () {
  'use strict';

  const terminalOutput = document.getElementById('terminal-json-output');
  if (!terminalOutput) return;

  const skillsData = `{
  <span class="json-key">"seo"</span>: <span class="json-val-bool">true</span>,
  <span class="json-key">"web_development"</span>: <span class="json-val-bool">true</span>,
  <span class="json-key">"shopify"</span>: <span class="json-val-bool">true</span>,
  <span class="json-key">"frameworks"</span>: [<span class="json-val-str">"React"</span>, <span class="json-val-str">"Next.js"</span>, <span class="json-val-str">"Tailwind"</span>],
  <span class="json-key">"database"</span>: <span class="json-val-str">"MySQL"</span>,
  <span class="json-key">"goal"</span>: <span class="json-val-str">"Build. Rank. Grow. Repeat!"</span>,
  <span class="json-key">"passion"</span>: <span class="json-val-str">"Learning &amp; Sharing"</span>
}`;

  function startTerminalTyping() {
    terminalOutput.innerHTML = '';
    let index = 0;
    
    // Smoothly render HTML chunks
    const lines = skillsData.split('\n');
    let lineIdx = 0;

    function printNextLine() {
      if (lineIdx < lines.length) {
        terminalOutput.innerHTML += (lineIdx > 0 ? '\n' : '') + lines[lineIdx];
        lineIdx++;
        setTimeout(printNextLine, 80);
      }
    }

    printNextLine();
  }

  // Run typing animation after initial delay
  setTimeout(startTerminalTyping, 500);
})();
