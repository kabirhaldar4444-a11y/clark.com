import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Maximize2, 
  Minimize2 
} from 'lucide-react';

export default function PdfViewer({ 
  fileUrl, 
  fileName = "Clark agreement.pdf", 
  fileSize = "637 KB", 
  title = "MoHUA & Clark Construction Agreement Document",
  subtitle = "Official Strategic Partnership Agreement Document"
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div 
      ref={containerRef}
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        boxShadow: isFullscreen ? 'none' : 'var(--shadow-premium)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: isFullscreen ? 'fixed' : 'relative',
        top: isFullscreen ? 0 : 'auto',
        left: isFullscreen ? 0 : 'auto',
        right: isFullscreen ? 0 : 'auto',
        bottom: isFullscreen ? 0 : 'auto',
        width: isFullscreen ? '100vw' : '100%',
        height: isFullscreen ? '100vh' : 'auto',
        zIndex: isFullscreen ? 999999 : 1,
        transition: 'all 0.3s ease'
      }}
    >
      {/* Top Header & Clean Minimal Toolbar */}
      <div style={{
        backgroundColor: 'var(--bg-deep)',
        borderBottom: '1px solid var(--border-color)',
        padding: '16px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px'
      }}>
        {/* File Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            width: '42px',
            height: '42px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <FileText size={22} color="#EF4444" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h4 style={{ color: 'var(--text-white)', fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>
                {fileName}
              </h4>
              <span style={{
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--success)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '0.65rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Verified PDF
              </span>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', marginTop: '2px' }}>
              {subtitle} • {fileSize}
            </span>
          </div>
        </div>

        {/* Minimal Actions - Fullscreen Only */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={toggleFullscreen}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-white)',
              padding: '8px 14px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontWeight: 600,
              transition: 'var(--transition-fast)'
            }}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            <span>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: isFullscreen ? 'calc(100vh - 75px)' : '800px',
        backgroundColor: 'var(--bg-deep)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <object
          data={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=1`}
          type="application/pdf"
          width="100%"
          height="100%"
          style={{ border: 'none', flexGrow: 1 }}
        >
          {/* Fallback iframe */}
          <iframe
            src={`${fileUrl}#toolbar=0`}
            title={title}
            width="100%"
            height="100%"
            style={{ border: 'none' }}
          >
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p>Document viewer is active.</p>
            </div>
          </iframe>
        </object>
      </div>
    </div>
  );
}
