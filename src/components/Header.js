export default function Header() {
  return (
    <header className="header">
      <h1>Web Dev Roadmap</h1>
      <ul className="flex">
        <li className="main-list">
          <a className="main-link" href="www">
            Basics
          </a>
        </li>
        <li className="main-list">
          <a className="main-link" href="www">
            Frameworks
          </a>
        </li>
        <li className="main-list">
          <a className="main-link" href="www">
            Tips
          </a>
        </li>
      </ul>
    </header>
  );
}