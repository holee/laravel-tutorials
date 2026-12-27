/**
 * Zero-dependency Single-Pass Syntax Highlighter for Laravel Courses
 * Supports: php, blade, bash, json, sql, http, env, text
 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function tokenize(code, regex, classifier) {
    let out = '';
    let lastIndex = 0;
    let match;
    regex.lastIndex = 0;

    while ((match = regex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, match.index));
      }
      const cls = classifier(match);
      const raw = escapeHtml(match[0]);
      out += cls ? `<span class="${cls}">${raw}</span>` : raw;
      lastIndex = regex.lastIndex;
      if (match[0].length === 0) regex.lastIndex++;
    }

    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  // PHP Tokenizer
  const PHP_RE = new RegExp(
    [
      '(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|#\\[[^\\]]*\\]|#[^\\n]*)', // 1: comments or PHP 8 attributes
      "('(?:\\\\.|[^'\\\\])*'|\"(?:\\\\.|[^\"\\\\])*\")",               // 2: strings
      '(<\\?php|\\?>)',                                                  // 3: php tags
      '(\\$[a-zA-Z_][a-zA-Z0-9_]*)',                                     // 4: variables
      '\\b(namespace|use|class|interface|trait|enum|extends|implements|public|protected|private|static|readonly|final|abstract|function|fn|return|new|if|else|elseif|switch|case|default|match|for|foreach|as|while|try|catch|finally|throw|true|false|null|array|string|int|float|bool|void|mixed|self|parent|const|echo|yield)\\b', // 5: keywords
      '\\b([A-Z][a-zA-Z0-9_]+)\\b',                                      // 6: Class/Facade names
      '\\b([a-z_][a-zA-Z0-9_]*)(?=\\s*\\()',                             // 7: function/method calls
      '\\b(\\d+(?:\\.\\d+)?)\\b',                                        // 8: numbers
      '(->|\\?->|::|=>)'                                                 // 9: PHP operators
    ].join('|'),
    'g'
  );

  function highlightPHP(code) {
    return tokenize(code, PHP_RE, (m) => {
      if (m[1]) return m[1].startsWith('#[') ? 'tok-attr' : 'tok-cmt';
      if (m[2]) return 'tok-str';
      if (m[3]) return 'tok-kw';
      if (m[4]) return 'tok-var';
      if (m[5]) return 'tok-kw';
      if (m[6]) return 'tok-cls';
      if (m[7]) return 'tok-fn';
      if (m[8]) return 'tok-num';
      if (m[9]) return 'tok-op';
      return '';
    });
  }

  // Blade + HTML Tokenizer
  const BLADE_RE = new RegExp(
    [
      '(\\{\\{--[\\s\\S]*?--\\}\\}|<!--[\\s\\S]*?-->)',                  // 1: comments
      '(@[a-zA-Z_][a-zA-Z0-9_]*)',                                       // 2: blade directives
      '(\\{\\{|\\}\\}|\\{!!|!!\\})',                                     // 3: blade echo delimiters
      '(\\$[a-zA-Z_][a-zA-Z0-9_]*)',                                     // 4: variables
      '(<\\/?[a-zA-Z][a-zA-Z0-9:-]*|\\s*\\/?>)',                         // 5: HTML/Component tags
      "('(?:\\\\.|[^'\\\\])*'|\"(?:\\\\.|[^\"\\\\])*\")",               // 6: strings
      '\\b([a-zA-Z_:@][a-zA-Z0-9_.:-]*)(?=\\s*=)'                        // 7: HTML attributes
    ].join('|'),
    'g'
  );

  function highlightBlade(code) {
    return tokenize(code, BLADE_RE, (m) => {
      if (m[1]) return 'tok-cmt';
      if (m[2]) return 'tok-dir';
      if (m[3]) return 'tok-kw';
      if (m[4]) return 'tok-var';
      if (m[5]) return 'tok-tag';
      if (m[6]) return 'tok-str';
      if (m[7]) return 'tok-prop';
      return '';
    });
  }

  // Bash / Artisan Terminal Tokenizer
  const BASH_RE = new RegExp(
    [
      '(#[^\\n]*)',                                                      // 1: comments
      "('(?:\\\\.|[^'\\\\])*'|\"(?:\\\\.|[^\"\\\\])*\")",               // 2: strings
      '^\\s*(\\$)',                                                      // 3: prompt
      '\\b(php|artisan|composer|npm|npx|git|curl|docker|sail|mysql|redis-cli|cd|mkdir|cp|chmod)\\b', // 4: commands
      '(--?[a-zA-Z0-9_-]+(?:=[a-zA-Z0-9_./:-]+)?)',                      // 5: flags
      '\\b([a-z]+:[a-z0-9:-]+)\\b'                                       // 6: artisan subcommands (make:model)
    ].join('|'),
    'gm'
  );

  function highlightBash(code) {
    return tokenize(code, BASH_RE, (m) => {
      if (m[1]) return 'tok-cmt';
      if (m[2]) return 'tok-str';
      if (m[3]) return 'tok-op';
      if (m[4]) return 'tok-fn';
      if (m[5]) return 'tok-attr';
      if (m[6]) return 'tok-dir';
      return '';
    });
  }

  // JSON Tokenizer
  const JSON_RE = new RegExp(
    [
      '("(?:\\\\.|[^"\\\\])*")(?=\\s*:)',                                // 1: keys
      '("(?:\\\\.|[^"\\\\])*")',                                         // 2: string values
      '\\b(true|false|null)\\b',                                         // 3: booleans/null
      '(-?\\d+(?:\\.\\d+)?)'                                             // 4: numbers
    ].join('|'),
    'g'
  );

  function highlightJSON(code) {
    return tokenize(code, JSON_RE, (m) => {
      if (m[1]) return 'tok-prop';
      if (m[2]) return 'tok-str';
      if (m[3]) return 'tok-kw';
      if (m[4]) return 'tok-num';
      return '';
    });
  }

  // HTTP Request/Response Tokenizer
  const HTTP_RE = new RegExp(
    [
      '^(GET|POST|PUT|PATCH|DELETE|OPTIONS)\\b',                         // 1: HTTP methods
      '^(HTTP\\/[0-9.]+\\s+\\d+[^\\n]*)',                                // 2: status line
      '^([A-Za-z-]+)(?=:)',                                              // 3: headers
      '("(?:\\\\.|[^"\\\\])*")(?=\\s*:)',                                // 4: JSON key in body
      '("(?:\\\\.|[^"\\\\])*")',                                         // 5: strings
      '\\b(true|false|null)\\b',                                         // 6: bool/null
      '\\b(\\d+)\\b'                                                     // 7: numbers
    ].join('|'),
    'gm'
  );

  function highlightHTTP(code) {
    return tokenize(code, HTTP_RE, (m) => {
      if (m[1]) {
        const v = m[1];
        if (v === 'GET') return 'tok-http-get';
        if (v === 'POST') return 'tok-http-post';
        if (v === 'PUT' || v === 'PATCH') return 'tok-http-put';
        return 'tok-http-del';
      }
      if (m[2]) return 'tok-dir';
      if (m[3]) return 'tok-cls';
      if (m[4]) return 'tok-prop';
      if (m[5]) return 'tok-str';
      if (m[6]) return 'tok-kw';
      if (m[7]) return 'tok-num';
      return '';
    });
  }

  // ENV / INI Tokenizer
  const ENV_RE = new RegExp(
    [
      '(#[^\\n]*)',                                                      // 1: comments
      '^([A-Z0-9_]+)(?==)',                                              // 2: env keys
      '(=)',                                                             // 3: equals
      "('(?:\\\\.|[^'\\\\])*'|\"(?:\\\\.|[^\"\\\\])*\")"                // 4: strings
    ].join('|'),
    'gm'
  );

  function highlightEnv(code) {
    return tokenize(code, ENV_RE, (m) => {
      if (m[1]) return 'tok-cmt';
      if (m[2]) return 'tok-prop';
      if (m[3]) return 'tok-op';
      if (m[4]) return 'tok-str';
      return '';
    });
  }

  // SQL Tokenizer
  const SQL_RE = new RegExp(
    [
      '(--[^\\n]*)',                                                     // 1: comments
      "('(?:\\\\.|[^'\\\\])*')",                                         // 2: strings
      '\\b(SELECT|FROM|WHERE|JOIN|LEFT|INNER|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|ORDER|BY|GROUP|LIMIT|OFFSET|AND|OR|IN|AS|NOT|NULL|PRIMARY|KEY|FOREIGN|REFERENCES|DESC|ASC)\\b', // 3: keywords
      '\\b(\\d+)\\b'                                                     // 4: numbers
    ].join('|'),
    'gi'
  );

  function highlightSQL(code) {
    return tokenize(code, SQL_RE, (m) => {
      if (m[1]) return 'tok-cmt';
      if (m[2]) return 'tok-str';
      if (m[3]) return 'tok-kw';
      if (m[4]) return 'tok-num';
      return '';
    });
  }

  function highlight(code, lang) {
    const clean = (code || '').replace(/^\n+|\n+$/g, '');
    const l = (lang || 'text').toLowerCase();
    let html;

    switch (l) {
      case 'php':
        html = highlightPHP(clean);
        break;
      case 'blade':
      case 'html':
        html = highlightBlade(clean);
        break;
      case 'bash':
      case 'sh':
      case 'terminal':
        html = highlightBash(clean);
        break;
      case 'json':
        html = highlightJSON(clean);
        break;
      case 'http':
        html = highlightHTTP(clean);
        break;
      case 'env':
      case 'ini':
        html = highlightEnv(clean);
        break;
      case 'sql':
        html = highlightSQL(clean);
        break;
      default:
        html = escapeHtml(clean);
    }

    // Wrap each line with a clean line number gutter
    const lines = html.split('\n');
    return lines
      .map((line, i) => `<span class="code-line"><span class="line-num">${i + 1}</span>${line || ' '}</span>`)
      .join('');
  }

  global.CodeHighlighter = { highlight, escapeHtml };
})(window);
