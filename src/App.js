import './App.css';
import FileExplorer from './component/fileExplorer';
import data from './data.json';
import Todo from './component/toDo';

function App() {
  return (
    <div className="App">
      <h1>File Explorer</h1>
      <FileExplorer initialData={data} />
      <Todo/>
    </div>
  );
}

export default App;
