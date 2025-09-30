import ItemsGrid from "../grid/ItemsGrid"; 
  
  interface User {
    id: number;
    name: string;
    profile: string;
  }

  interface ItemData {
    src: string;
    alt?: string;
  }
  interface ItemPayload {
  id: string;
  qnt: number;
}

  interface ItemsSelectorProps {
  user: User;
  items: ItemData[];
  onConfirm?: (result: { id: number; qnt: number }[], user: User) => void;
}

export default function ItemsSelector({ user, items, onConfirm }: ItemsSelectorProps) {

    return (
        <>
          <ItemsGrid user={user} items={items} onConfirm={onConfirm} />
        </>
      );
}