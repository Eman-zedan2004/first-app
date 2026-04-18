import "./Content.css";

export default function Content({data, name}) {
  return (
    <main className="page-content">
      {data} page
      <br /><br />
      Developed by: {name}
    </main>
  );
}


