---
layout: default
title: Code Playground
permalink: /playground/
description: Interactive code editor supporting JavaScript and Python. Write, run, and share code snippets directly in your browser.
legacy_styles: false
---

<header class="page-head">
  <h1>Code playground</h1>
  <p class="lead">Write and run code in your browser. JavaScript runs in a sandbox, and Python is powered by <a href="https://pyodide.org/">Pyodide</a>.</p>
</header>

<div class="playground">
  <div class="playground-bar">
    <select id="language-select" aria-label="Language"><option value="javascript">JavaScript</option><option value="python">Python</option></select>
    <select id="example-select" aria-label="Load example"><option value="">-- Select Example --</option></select>
    <span id="pyodide-status" class="status-badge status-ready" role="status">JavaScript ready</span>
    <div class="playground-actions">
      <button id="share-code" class="btn btn-ghost" type="button">Share</button>
      <button id="run-code" class="btn btn-primary" type="button">Run</button>
    </div>
  </div>
  <div class="playground-pane">
    <div class="pane-head"><h2>Editor</h2><button id="copy-code" class="btn btn-ghost" type="button">Copy Code</button></div>
    <div id="code-editor" aria-label="Code editor"></div>
  </div>
  <div class="playground-pane">
    <div class="pane-head"><h2>Output</h2><span id="execution-time" class="meta"></span><button id="clear-output" class="btn btn-ghost" type="button">Clear</button><button id="copy-output" class="btn btn-ghost" type="button">Copy Output</button></div>
    <div id="code-output" tabindex="0" role="log" aria-label="Output"></div>
  </div>
</div>
<p class="playground-keys"><kbd>Ctrl</kbd> + <kbd>Enter</kbd> runs, <kbd>Ctrl</kbd> + <kbd>S</kbd> copies a share link, <kbd>Tab</kbd> indents.</p>

<section class="section" aria-labelledby="how-title">
  <h2 id="how-title" class="sr-only">How it works</h2>
  <div class="play-info">
    <div><h3>Features</h3><ul><li><strong>JavaScript Execution</strong>: Run JavaScript code in a secure sandboxed iframe</li><li><strong>Python Support</strong>: Full Python 3 via Pyodide (loads on first use)</li><li><strong>Syntax Highlighting</strong>: Live JavaScript and Python token colouring via CodeMirror</li><li><strong>Smart Indentation</strong>: Enter preserves indentation and adds a level after <code>{</code> or <code>:</code></li><li><strong>Autosave</strong>: Your code is saved per-language and restored on your next visit</li><li><strong>Code Examples</strong>: Pre-built examples for common patterns</li><li><strong>Share Links</strong>: Generate shareable URLs with your code</li><li><strong>Keyboard Shortcuts</strong>: Quick run with Ctrl+Enter</li><li><strong>Execution Timing</strong>: See how long your code takes to run</li></ul></div>
    <div><h3>Limitations</h3><ul><li><strong>5 second timeout</strong>: Code that runs longer will be terminated</li><li><strong>No network access</strong>: Fetch/requests are blocked for security</li><li><strong>No file system</strong>: Cannot read/write files</li><li><strong>Browser-only</strong>: Code runs entirely client-side</li><li><strong>Python packages</strong>: Only standard library and a few extras available</li></ul><h3>Tips</h3><ul><li>Use <code>console.log()</code> in JavaScript to print output</li><li>Use <code>print()</code> in Python to display results</li><li>Python loads on first use (~5MB download)</li><li>Share links include your code in the URL (keep them short!)</li></ul></div>
  </div>
</section>

<section class="section" aria-labelledby="res-title">
  <h2 id="res-title">Coding resources</h2>
  
<div class="resources-grid">
<div class="resource-category">
<div class="category-header">
<h3>Official Docs</h3>
</div>
<ul class="resource-list">
<li>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">MDN Web Docs</span>
<span class="resource-desc">Comprehensive JavaScript reference and guides</span>
</a>
</li>
<li>
<a href="https://docs.python.org/3/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">Python.org</span>
<span class="resource-desc">Official Python documentation and tutorials</span>
</a>
</li>
<li>
<a href="https://www.w3schools.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">W3Schools</span>
<span class="resource-desc">Web development tutorials and references</span>
</a>
</li>
</ul>
</div>

<div class="resource-category">
<div class="category-header">
<h3>Learning Platforms</h3>
</div>
<ul class="resource-list">
<li>
<a href="https://www.freecodecamp.org/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">freeCodeCamp</span>
<span class="resource-desc">Free coding bootcamp with certifications</span>
</a>
</li>
<li>
<a href="https://www.codecademy.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">Codecademy</span>
<span class="resource-desc">Interactive coding courses and projects</span>
</a>
</li>
<li>
<a href="https://www.theodinproject.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">The Odin Project</span>
<span class="resource-desc">Full-stack web development curriculum</span>
</a>
</li>
</ul>
</div>

<div class="resource-category">
<div class="category-header">
<h3>Code Challenges</h3>
</div>
<ul class="resource-list">
<li>
<a href="https://leetcode.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">LeetCode</span>
<span class="resource-desc">Algorithm and data structure challenges</span>
</a>
</li>
<li>
<a href="https://www.hackerrank.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">HackerRank</span>
<span class="resource-desc">Coding challenges and competitions</span>
</a>
</li>
<li>
<a href="https://www.codewars.com/" target="_blank" rel="noopener noreferrer" class="resource-link">
<span class="resource-name">Codewars</span>
<span class="resource-desc">Practice coding through kata challenges</span>
</a>
</li>
</ul>
</div>
</div>
</section>

<script type="module" src="{{ '/assets/js/playground.js' | relative_url }}"></script>
