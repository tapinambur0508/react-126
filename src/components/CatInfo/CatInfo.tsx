interface CatInfoProps {
  title: string;
  age: number;
  isAvailable: boolean;
}

function CatInfo({ title, age, isAvailable }: CatInfoProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Age: {age}</p>
      <p>Available: {isAvailable ? "Yes" : "No"}</p>
    </div>
  );
}

export default CatInfo;
