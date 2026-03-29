import { ReactFlowProvider } from 'reactflow'; // 1. He import kara
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="App">
      {/* 2. Sarva components la ReactFlowProvider ne wrap kara */}
      <ReactFlowProvider>
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </ReactFlowProvider>
    </div>
  );
}

export default App;