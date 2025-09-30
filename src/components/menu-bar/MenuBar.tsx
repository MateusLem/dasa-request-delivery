import ConfirmBtn from "./ConfirmBtn";
import './MenuBar.css'
import UserCard from "./UserCard";
interface User {
  id: number;
  name: string;
  profile: string;
}

interface MenuBarProps {
  user: User;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function MenuBar({ user, onConfirm, onCancel }: MenuBarProps) {
  return (
    <div className="menuBar">
      <UserCard user={user} />
      <ConfirmBtn type="cancel" onClick={onCancel} />
      <ConfirmBtn type="confirm" onClick={onConfirm} />
    </div>
  );
}

