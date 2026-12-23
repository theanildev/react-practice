# Safe HTML & JSX Escaping

**Topic:** 01_JSX
**Difficulty:** Intermediate
**Concepts:** XSS protection, JSX auto-escaping, safe text rendering, preset attack payloads

## Problem Statement
Build an interactive demo proving how JSX automatically escapes user-entered HTML and script strings to prevent Cross-Site Scripting (XSS) attacks.

## Requirements
- Provide a controlled `<textarea>` where users can type or paste raw HTML/script markup.
- Include clickable preset payload buttons (e.g., `<script>`, `<img onerror>`, `<b>` bold tag, hyperlink).
- Render the exact user string inside JSX `{userInput}` so React escapes it safely as plain text.
- Display the underlying text node characters and an explicit breakdown of how special characters (`<`, `>`, `&`, `"`, `'`) are escaped.
- Do **not** use `dangerouslySetInnerHTML`.

## Sample Input / Expected Output
- **Input:** `<img src="x" onerror="alert('XSS')" />`
- **Output:**
  - The browser displays the literal text `<img src="x" onerror="alert('XSS')" />`
  - No image is loaded and no JavaScript alert runs
  - The escaped preview highlights `&lt;img src=&quot;x&quot; onerror=&quot;alert(&#39;XSS&#39;)&quot; /&gt;`

## Key Concepts Explained
- **Automatic Escaping:** By default, React escapes any string rendered inside JSX curly braces before inserting it into the DOM as a text node.
- **XSS Prevention:** Untrusted input containing `<script>` or event handlers (`onerror`, `onclick`) is rendered harmlessly as visible characters.
- **Why Escaping Matters:** Without escaping, malicious users could inject scripts that steal tokens or alter page content.
- **Rule of Thumb:** Avoid `dangerouslySetInnerHTML` unless HTML is explicitly sanitized by a trusted library (like DOMPurify).
