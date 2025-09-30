import { useState } from "react";
import Item from "./item/Item";
import './ItemsGrid.css'
import MenuBar from "../menu-bar/MenuBar";

interface User {
  id: number;
  name: string;
  profile: string;
}

interface ItemData {
  src: string;
  alt?: string;
}


interface ItemsGridProps {
  user: User;
  items: ItemData[];
  onConfirm?: (result: { id: number; qnt: number }[], user: User) => void;
}

export default function ItemsGrid({ user, items, onConfirm }: ItemsGridProps) {
  const [counts, setCounts] = useState<number[]>(new Array(items.length).fill(0));

  const handleCountChange = (index: number, newCount: number) => {
    const updatedCounts = [...counts];
    updatedCounts[index] = newCount;
    setCounts(updatedCounts);
  };

  const handleConfirm = () => {
    if (onConfirm) {
      const result = counts.map((qnt, index) => ({ id: index, qnt })).filter(item => item.qnt > 0);
      onConfirm(result, user);
    }
  };
  
  const handleCancel = () => {
    setCounts(new Array(items.length).fill(0));
  };

  return (
    <div>
      <div className="itemsGrid">
        {items.map((item, index) => (
          <Item
            key={index}
            src={item.src}
            alt={item.alt}
            count={counts[index]}
            onCountChange={(newCount) => handleCountChange(index, newCount)}/>
        ))}
      </div>

      <MenuBar user={user} onConfirm={handleConfirm} onCancel={handleCancel} />
    </div>
  );
}