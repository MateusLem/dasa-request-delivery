interface User {
  id: number;
  name: string;
  profile: string;
}

interface UserCardProps {
  user: User;
  onClick?: (id: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="userCard">
      <h2>{user.name}</h2> |
      <p>{user.profile.toUpperCase()}</p>
    </div>
  );
};

export default UserCard;
