export default function ImportantBox({ title }) {
  return (
    <div className="shrink-0 w-full h-10 theme-shadow rounded-md flex justify-center items-center">
      <span className="font-semibold">{title}</span>
    </div>
  );
}
