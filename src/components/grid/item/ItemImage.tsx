import React from "react";

interface ItemImageProps {
  src: string;
  alt?: string;
}

const ItemImage: React.FC<ItemImageProps> = ({ src, alt = "Item image" }) => {
  return (
    <div className="itemImage">
      <img src={src} className="logo" alt={alt} />
    </div>
  );
};

export default ItemImage;
