import React from "react";

interface QtdButtonProps {
  type?: "add" | "remove";
  onClick: () => void;
}

const QtdButton: React.FC<QtdButtonProps> = ({ type = "add", onClick }) => {
  return (
    <div className="qtdButton" onClick={onClick}>
      <span>{type === "add" ? "+" : "-"}</span>
    </div>
  );
};

export default QtdButton;