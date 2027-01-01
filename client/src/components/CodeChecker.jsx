import { useState } from 'react';
import { Parser } from 'acorn';
import jsx from 'acorn-jsx';

const JsxParser = Parser.extend(jsx());

const findError = (code) => {
  try {
    JsxParser.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
    return '';
  } catch (err) {
    return err.message;
  }
};

export default function CodeChecker() {
  const [code, setCode] = useState('');
  const [results, setResults] = useState([]);

  const checkText = () => {
    if (code.trim()) setResults([{ name: 'Pasted code', error: findError(code) }]);
  };

  const checkFiles = async (e) => {
    const files = Array.from(e.target.files);
    const checked = await Promise.all(
      files.map(async (f) => ({ name: f.name, error: findError(await f.text()) }))
    );
    setResults(checked);
  };

  return (
    <div className="card">
      <h3>Check JavaScript code</h3>
      <textarea rows="8" style={{ width: '100%' }} value={code} onChange={(e) => setCode(e.target.value)} />
      <button type="button" className="btn" onClick={checkText}>Check pasted code</button>
      <p>Or choose one or more files:</p>
      <input type="file" multiple accept=".js,.jsx,.mjs" onChange={checkFiles} />
      {results.map((r, i) => (
        <p key={i} style={{ color: r.error ? 'crimson' : 'green' }}>
          <strong>{r.name}:</strong> {r.error ? `${r.error} (line:column)` : 'No syntax errors'}
        </p>
      ))}
    </div>
  );
}