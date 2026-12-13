export default function AppHeader() {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Algorithm Visualizer home">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          algo<span className="brand-light">.vis</span>
        </span>
      </a>
      <span className="topbar-note">INTERACTIVE ALGORITHM VISUALIZER</span>
    </header>
  );
}
