interface ConfirmBtnProps {
  type?: "confirm" | "cancel";
  onClick: () => void;
}

const ConfirmBtn: React.FC<ConfirmBtnProps> = ({ type = "confirm", onClick }) => {
  const className = `confirmButton ${type === "confirm" ? "confirm" : "cancel"}`;

  return (
    <div className={className} onClick={onClick}>
      <span>{type === "confirm" ? "✓" : "✗"}</span>
    </div>
  );
};

export default ConfirmBtn;