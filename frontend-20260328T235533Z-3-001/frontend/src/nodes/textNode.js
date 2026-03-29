import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textAreaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  }, [currText]);

  // Variable Detection Logic {{variable}}
  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...currText.matchAll(regex)];
    const newVars = matches.map((match) => match[1]);
    setVariables([...new Set(newVars)]);
  }, [currText]);

  return (
    <div style={{ 
      background: 'rgba(25, 25, 28, 0.95)', 
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      padding: '20px', 
      borderRadius: '24px', 
      minWidth: '230px', 
      boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
      position: 'relative'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '12px', borderBottom: '1px solid #333', paddingBottom: '8px' }}>
        <span style={{ fontSize: '10px', color: '#8e8e93', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Intelligence Text
        </span>
      </div>

      {/* Dynamic Handles on LEFT side */}
      <div style={{ position: 'absolute', left: '-10px', top: '60px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {variables.map((varName) => (
          <div key={`${id}-${varName}`} style={{ position: 'relative' }}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ background: '#ff3b30', border: '2px solid #fff', width: '10px', height: '10px' }}
            />
            <span style={{ position: 'absolute', left: '15px', top: '-6px', fontSize: '9px', color: '#ff3b30', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
              {varName}
            </span>
          </div>
        ))}
      </div>

      {/* Text Area */}
      <textarea
        ref={textAreaRef}
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        style={{
          width: '100%',
          minHeight: '60px',
          background: '#1c1c1e',
          color: '#fff',
          border: '1px solid #3a3a3c',
          borderRadius: '12px',
          padding: '12px',
          resize: 'none',
          fontSize: '13px',
          outline: 'none'
        }}
      />

      {/* Default Right Handle */}
      <Handle 
        type="source" 
        position={Position.Right} 
        id="output" 
        style={{ background: '#007aff', border: '2px solid #fff', width: '10px', height: '10px' }} 
      />
    </div>
  );
};