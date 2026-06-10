import css from "./ClickButton.module.css";

interface ClickButtonProps {
  color: string;
  children: React.ReactNode;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

function ClickButton({ color, children, onClick }: ClickButtonProps) {
  return (
    <button
      style={{ backgroundColor: color }}
      className={css.btn}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default ClickButton;
