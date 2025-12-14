import React, { useState } from "react";

interface FolderType {
  id: number;
  name: string;
  children: FolderType[];
}

const initialFolders: FolderType[] = [
  {
    id: 1,
    name: "Root",
    children: [],
  },
];

interface FolderProps {
  folder: FolderType;
  onAdd: (parentId: number) => void;
}

function Folder({ folder, onAdd }: FolderProps) {
  return (
    <div style={{ marginLeft: 20 }}>
      📁 {folder.name}
      <button onClick={() => onAdd(folder.id)}>+ Folder</button>

      {folder.children.map((child) => (
        <Folder
          key={child.id}
          folder={child}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}

export default function DynamicFolder() {
  const [folders, setFolders] = useState<FolderType[]>(initialFolders);

  const addFolder = (parentId: number) => {
    const newFolder: FolderType = {
      id: Date.now(),
      name: "New Folder",
      children: [],
    };

    const addRecursively = (items: FolderType[]): FolderType[] =>
      items.map((item) =>
        item.id === parentId
          ? { ...item, children: [...item.children, newFolder] }
          : { ...item, children: addRecursively(item.children) }
      );

    setFolders(addRecursively(folders));
  };

  return (
    <>
      {folders.map((folder) => (
        <Folder
          key={folder.id}
          folder={folder}
          onAdd={addFolder}
        />
      ))}
    </>
  );
}
