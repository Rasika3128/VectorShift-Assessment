import { BaseNode } from './BaseNode';
import { Handle, Position } from 'reactflow';

export const NoteNode = ({ id }) => {
  return (
    <BaseNode id={id} label="Personal Note">
      <textarea 
        placeholder="Type here..." 
        style={{ width: '100%', background: 'transparent', color: '#fff', border: 'none', outline: 'none' }} 
      />
      <Handle type="source" position={Position.Right} id="out" />
    </BaseNode>
  );
};