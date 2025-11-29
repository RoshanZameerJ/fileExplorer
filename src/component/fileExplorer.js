import { useState } from "react";
import '../App.css';

const List = ({ list, addTodo, deleteNode }) => {
  const [isExpand, setIsExpand] = useState({});

  return (
    <div className="container">
      {list.map((node) => (
        <div key={node.id} style={{ marginLeft: "20px" }}>
          {node.isFolder && (
            <span
              onClick={() =>
                setIsExpand((prev) => ({
                  ...prev,
                  [node.id]: !prev[node.id],
                }))
              }
              style={{ cursor: "pointer", marginRight: "8px" }}
            >
              {isExpand[node.id] ? "-" : "+"}
            </span>
          )}

          <span>{node.name}</span>

          {node.isFolder && (
            <span
              onClick={() => addTodo(node.id)}
              style={{
                marginLeft: "8px",
                cursor: "pointer",
                color: "blue",
              }}
            >
              add
            </span>
          )}

          <span
            onClick={() => deleteNode(node.id)}
            style={{
              marginLeft: "8px",
              cursor: "pointer",
              color: "red",
            }}
          >
            delete
          </span>

          {isExpand[node.id] && node.child && (
            <List list={node.child} addTodo={addTodo} deleteNode={deleteNode} />
          )}
        </div>
      ))}
    </div>
  );
};

export default function FileExplorer({ initialData }) {
  const [data, setData] = useState(initialData);

  const addTodo = (parentId) => {
    const name = prompt("Enter name");
    if (!name) return;

    const newNode = {
      id: Date.now().toString(),
      name,
      isFolder: true,
      child: [],
    };

    const updateTree = (tree) =>
      tree.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            child: node.child ? [...node.child, newNode] : [newNode],
          };
        }

        if (node.child) {
          return { ...node, child: updateTree(node.child) };
        }

        return node;
      });

    setData((prev) => updateTree(prev));
  };


  const deleteNode = (targetId) => {
    const removeNode = (tree) => {
      return tree
        .filter((node) => node.id !== targetId) 
        .map((node) => {
          if (node.child) {
            return { ...node, child: removeNode(node.child) };
          }
          return node;
        });
    };

    setData((prev) => removeNode(prev));
  };

  return <List list={data} addTodo={addTodo} deleteNode={deleteNode} />;
}
