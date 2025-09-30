import ItemImage from "./ItemImage";
import QtdButton from "./QtdButton";

interface ItemProps {
  src: string;
  alt?: string;
  count: number;
  onCountChange?: (count: number) => void;
}

export default function Item({ src, alt, count, onCountChange }: ItemProps) {
  const handleAdd = () => onCountChange?.(count + 1);
  const handleRemove = () => onCountChange?.(Math.max(count - 1, 0));

  return (
    <div className="item">
      <ItemImage src={src} alt={alt} />
      <div className="menuItemBar">
        <QtdButton type="remove" onClick={handleRemove} />
        <span className="count">{count}</span>
        <QtdButton type="add" onClick={handleAdd} />
      </div>
    </div>
  );
}
