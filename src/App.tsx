import './App.css'
import ItemsSelector from './components/selector/ItemsSelector';

import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";

interface User {
  id: number;
  name: string;
  profile: string;
}

interface Item {
  src: string;
  alt?: string;
}

const items: Item[][] = [
  [
    { src: "/mask.jpg", alt: "Mask" },
    { src: "/needle.jpg", alt: "Needle" },
    { src: "/gloves.jpg", alt: "Gloves" },
    { src: "/gauze.jpg", alt: "Gauze" },
    { src: "/cover-glass.jpg", alt: "Cover Glass" },
    { src: "/vial.jpg", alt: "Vial" },
    { src: "/test-tube.jpg", alt: "Test Tube" },
    { src: "/termometer.jpg", alt: "Termometer" },
  ],
  [
    { src: "/blanket.jpg", alt: "Blanket" },
    { src: "/water.jpg", alt: "Water" },
    { src: "/stapler.jpg", alt: "Stapler" },
    { src: "/clips.jpg", alt: "Clips" },
    { src: "/office-label.jpg", alt: "Office Label" },
    { src: "/plastic-cup.jpg", alt: "Plastic Cup" },
    { src: "/clipboard.jpg", alt: "Clipboard" },
    { src: "/paper.jpg", alt: "Paper" },
  ]
];

const users: User[] = [
  { id: 1, name: "Alice", profile: "nurse" },
  { id: 2, name: "Bob", profile: "concierge" }
];

interface SelectedItem {
  id: number;
  qnt: number;
}

interface ItemData {
  id: number;
  qnt: number;
  src: string;
  alt: string;
}

interface Payload {
  user: User;
  items: ItemData[];
}

function UserSelector({ users }: { users: User[] }) {
  const navigate = useNavigate();

  const handleUserSelect = (user: User) => {
    const userItems = items[user.id - 1];
    navigate("/items", { state: { user, items: userItems } });
  };

  return (
    <div style={{ color: "black" }}>
      <h2>Select a user to login:</h2>
      {users.map((user) => (
        <div className="userSelector"
          key={user.id}
          onClick={() => handleUserSelect(user)}
        >
          <h3>{user.name}</h3>
          <p>{user.profile.toUpperCase()}</p>
        </div>
      ))}
    </div>
  );
}

function ItemSelectorPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, items } = (location.state as { user: User; items: Item[] }) || {};

  const handleConfirm = (payload: SelectedItem[]) => {
    if (payload.length === 0) {
      alert("No items selected");
      return;
    }

    const itemData: ItemData[] = payload.map((element) => {
      const found = items[element.id];
      return {
        id: element.id,
        qnt: element.qnt,
        alt: found?.alt || "Unknown",
        src: found?.src || "Unknown",
      };
    });

    const finalPayload: Payload = {
      user,
      items: itemData,
    };

    navigate("/summary", { state: finalPayload });
  };

  if (!user) return <p>No user selected. Please go back.</p>;

  return (
    <div>
      <ItemsSelector user={user} items={items} onConfirm={handleConfirm} />
    </div>
  );
}

function SummaryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as Payload | undefined;

  if (!state) return <p>No data. Please go back.</p>;

  const { user, items } = state;

  const date = new Date().toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const handleReturn = () => {
    navigate("/");
  };

  return (
    <>
      <div className='summaryContainer'>
        <h2><b>SUMMARY</b></h2>
        <h3>Requester: {user.name}</h3>
        <h3>Date: {date}</h3>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <img src={item.src?.toString()} alt={item.alt} />
              <span>{item.alt} — {item.qnt}x</span>
              <input type='checkbox'></input>
            </li>
          ))}
        </ul>
      </div>
      <div className='returnBtn' onClick={handleReturn}>Voltar</div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserSelector users={users} />} />
        <Route path="/items" element={<ItemSelectorPage />} />
        <Route path="/summary" element={<SummaryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

