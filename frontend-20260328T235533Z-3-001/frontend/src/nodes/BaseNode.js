import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children }) => {
  return (
    <div style={{ 
      background: 'rgba(25, 25, 28, 0.9)', 
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '18px', 
      borderRadius: '20px', 
      minWidth: '220px', 
      color: '#efeff4',
      boxShadow: '0 12px 24px rgba(0,0,0,0.4)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '15px', 
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)', 
        paddingBottom: '8px'
      }}>
        <div style={{ 
          fontSize: '11px', 
          color: '#8e8e93', 
          textTransform: 'uppercase', 
          fontWeight: '700', 
          letterSpacing: '0.8px' 
        }}>
          {label}
        </div>
        <div style={{ fontSize: '9px', color: '#444' }}>#{id}</div>
      </div>

      {/* Content */}
      <div style={{ fontSize: '14px' }}>
        {children}
      </div>
    </div>
  );
};