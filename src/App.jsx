import { useState, useRef, useCallback } from 'react';
import mammoth from 'mammoth';
import html2pdf from 'html2pdf.js';
import './index.css';

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export default function App() {
  const [file, setFile] = useState(null);
  const [htmlContent, setHtmlContent] = useState('');
  const [status, setStatus] = useState('idle'); // idle | parsing | ready | converting | done | error
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [showPreview, setShowPreview] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [pdfBlob, setPdfBlob] = useState(null);
  const inputRef = useRef(null);
  const previewRef = useRef(null);

  const reset = () => {
    setFile(null);
    setHtmlContent('');
    setStatus('idle');
    setProgress(0);
    setErrorMsg('');
    setPdfBlob(null);
  };

  const processFile = useCallback(async (f) => {
    if (!f) return;
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
    ];
    const isDocx = f.name.toLowerCase().endsWith('.docx') || f.name.toLowerCase().endsWith('.doc');
    if (!isDocx && !validTypes.includes(f.type)) {
      setErrorMsg('Please upload a .docx or .doc file.');
      setStatus('error');
      return;
    }

    setFile(f);
    setStatus('parsing');
    setProgress(20);
    setErrorMsg('');

    try {
      const arrayBuffer = await f.arrayBuffer();
      setProgress(50);

      const result = await mammoth.convertToHtml(
        { arrayBuffer },
        {
          styleMap: [
            "p[style-name='Heading 1'] => h1:fresh",
            "p[style-name='Heading 2'] => h2:fresh",
            "p[style-name='Heading 3'] => h3:fresh",
          ],
        }
      );
      setProgress(90);
      setHtmlContent(result.value);
      setProgress(100);
      setStatus('ready');
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to parse document. Make sure it is a valid .docx file.');
      setStatus('error');
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    processFile(f);
  }, [processFile]);

  const handleFileSelect = (e) => {
    const f = e.target.files[0];
    processFile(f);
  };

  const convertToPdf = async () => {
    if (!htmlContent) return;
    setStatus('converting');
    setProgress(10);

    const container = document.createElement('div');
    container.innerHTML = htmlContent;
    container.style.cssText = `
      font-family: 'Inter', Arial, sans-serif;
      padding: 40px;
      color: #1e293b;
      line-height: 1.7;
      font-size: 14px;
      max-width: 800px;
    `;

    // Style headings
    container.querySelectorAll('h1').forEach(el => {
      el.style.cssText = 'font-size:24px;font-weight:800;margin:24px 0 12px;color:#0f172a;';
    });
    container.querySelectorAll('h2').forEach(el => {
      el.style.cssText = 'font-size:20px;font-weight:700;margin:20px 0 10px;color:#1e293b;';
    });
    container.querySelectorAll('h3').forEach(el => {
      el.style.cssText = 'font-size:17px;font-weight:700;margin:16px 0 8px;color:#334155;';
    });
    container.querySelectorAll('table').forEach(el => {
      el.style.cssText = 'width:100%;border-collapse:collapse;margin:16px 0;';
    });
    container.querySelectorAll('th, td').forEach(el => {
      el.style.cssText = 'padding:8px 12px;border:1px solid #e2e8f0;text-align:left;font-size:13px;';
    });
    container.querySelectorAll('th').forEach(el => {
      el.style.cssText += 'background:#f1f5f9;font-weight:600;';
    });

    setProgress(30);

    try {
      const opt = {
        margin: [0.6, 0.7, 0.6, 0.7],
        filename: file.name.replace(/\.(docx?|doc)$/i, '') + '.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
      };

      setProgress(50);
      const blob = await html2pdf().set(opt).from(container).outputPdf('blob');
      setProgress(100);
      setPdfBlob(blob);
      setStatus('done');
    } catch (err) {
      console.error(err);
      setErrorMsg('PDF conversion failed. Please try again.');
      setStatus('error');
    }
  };

  const downloadPdf = () => {
    if (!pdfBlob) return;
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name.replace(/\.(docx?|doc)$/i, '') + '.pdf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Animated Background */}
      <div className="app-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-pattern" />
      </div>

      <div className="app-wrapper">
        {/* Navbar */}
        <nav className="navbar">
          <a href="/" className="navbar-brand">
            <div className="navbar-icon">D</div>
            <div className="navbar-name">DocFlow<span>Word → PDF</span></div>
          </a>
          <ul className="navbar-links">
            <li><button className="nav-pill active">Converter</button></li>
            <li><button className="nav-pill">About</button></li>
          </ul>
        </nav>

        {/* Main */}
        <main className="main-content">
          {/* Hero */}
          <div className="hero-header">
            <div className="hero-badge">
              <span className="pulse-dot" />
              Free &amp; Private — Runs in Your Browser
            </div>
            <h1 className="hero-title">
              Convert Word to PDF<br />
              <span className="gradient-text">Instantly</span>
            </h1>
            <p className="hero-subtitle">
              Drop your <strong>.docx</strong> file below and get a clean, print-ready PDF in seconds. No uploads to any server — everything happens right here.
            </p>
          </div>

          {/* Upload Zone — show when idle or error with no file */}
          {(!file || status === 'error') && (
            <div className="upload-zone-wrapper">
              <div
                className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <div className="upload-zone-inner">
                  <div className="upload-icon-wrapper">
                    <span className="upload-icon">📄</span>
                  </div>
                  <h3>Drop your Word document here</h3>
                  <p>or <strong style={{ color: 'var(--accent)' }}>click to browse</strong> from your computer</p>
                  <div className="file-types">.docx supported</div>
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  accept=".docx,.doc"
                  className="hidden-input"
                  onChange={handleFileSelect}
                />
              </div>

              {status === 'error' && (
                <div className="status-msg error" style={{ marginTop: 16 }}>
                  ⚠️ {errorMsg}
                </div>
              )}
            </div>
          )}

          {/* File Card — show after file loaded */}
          {file && status !== 'error' && (
            <div className="file-card">
              <div className="file-card-top">
                <div className="file-icon-box">
                  <span>DOCX</span>
                </div>
                <div className="file-info">
                  <div className="file-name">{file.name}</div>
                  <div className="file-meta">{formatBytes(file.size)}</div>
                </div>
                <button className="file-remove" onClick={reset} title="Remove file">✕</button>
              </div>

              {/* Progress Bar */}
              {(status === 'parsing' || status === 'converting') && (
                <div className="progress-container">
                  <div className="progress-header">
                    <span className="progress-label">
                      {status === 'parsing' ? 'Reading document...' : 'Generating PDF...'}
                    </span>
                    <span className="progress-pct">{progress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {/* Status Messages */}
              {status === 'parsing' && (
                <div className="status-msg processing">
                  <div className="spinner" /> Parsing your document...
                </div>
              )}

              {status === 'ready' && (
                <div className="status-msg success">
                  ✅ Document parsed successfully — ready to convert!
                </div>
              )}

              {status === 'converting' && (
                <div className="status-msg processing">
                  <div className="spinner" /> Generating your PDF...
                </div>
              )}

              {status === 'done' && (
                <div className="status-msg success">
                  🎉 PDF is ready! Click download below.
                </div>
              )}

              {/* Action Buttons */}
              <div className="file-actions">
                {status === 'ready' && (
                  <button className="btn btn-convert" onClick={convertToPdf}>
                    ⚡ Convert to PDF
                  </button>
                )}

                {status === 'done' && (
                  <>
                    <button className="btn btn-download" onClick={downloadPdf}>
                      ⬇ Download PDF
                    </button>
                    <button className="btn btn-new" onClick={reset}>
                      + New File
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Preview */}
          {htmlContent && status !== 'error' && (
            <div className="preview-wrapper">
              <div className="preview-card">
                <div className="preview-header">
                  <h4>👁️ Document Preview</h4>
                  <button
                    className="preview-toggle"
                    onClick={() => setShowPreview(!showPreview)}
                  >
                    {showPreview ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showPreview && (
                  <div
                    ref={previewRef}
                    className="preview-body"
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                  />
                )}
              </div>
            </div>
          )}

          {/* Features */}
          {status === 'idle' && (
            <div className="features-row">
              <div className="feature-chip">
                <span className="feature-emoji">🔒</span>
                <h4>100% Private</h4>
                <p>Files never leave your browser. Zero server uploads.</p>
              </div>
              <div className="feature-chip">
                <span className="feature-emoji">⚡</span>
                <h4>Lightning Fast</h4>
                <p>Instant parsing and conversion powered by WebAssembly.</p>
              </div>
              <div className="feature-chip">
                <span className="feature-emoji">🎨</span>
                <h4>Clean Output</h4>
                <p>Preserves formatting, tables, images, and headings.</p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer>
          <p>Built with precision by <span>DocFlow</span> · Your documents, your privacy.</p>
        </footer>
      </div>
    </>
  );
}
