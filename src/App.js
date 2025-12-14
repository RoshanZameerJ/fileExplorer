import './App.css';
import FileExplorer from './component/fileExplorer';
import data from './data.json';
import Todo from './component/toDo';
import Counter from './component/counter.tsx';
import DynamicFolder from './component/DynamicFolder.tsx'
function App() {
  return (
    <div className="App">
      <h1>File Explorer</h1>
      <FileExplorer initialData={data} />
      <Counter/>
      <Todo/>
      <h1>Dynamic Folder Tree</h1>
      <DynamicFolder />
    </div>
  );
}

export default App;
