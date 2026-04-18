import "./Content.css";

export default function Content({data}) {
  return (
    <main className="page-content">
      {data} page
      <h1 id="hello" style={{backgroundColor: "blue"}}>Hello</h1>
    </main>
  );
}


