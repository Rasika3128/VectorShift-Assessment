// toolbar.js
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div style={{ padding: '10px', borderBottom: '1px solid #333', backgroundColor: '#1a1a1a' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {/* Original Nodes */}
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />

                {/* --- 5 New Nodes (Part 1 Abstraction) --- */}
                <DraggableNode type='note' label='Note' />
                <DraggableNode type='timer' label='Timer' />
                <DraggableNode type='dropdown' label='Select' />
                <DraggableNode type='colorPicker' label='Color' />
                <DraggableNode type='fileUpload' label='File' />
            </div>
        </div>
    );
};