import WorksView from "./sections/works";
import Header from "./sections/header";
import BackgroundView from "./sections/background";
import IntroView from "./sections/intro";

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <IntroView />
        <BackgroundView />
        <WorksView />
      </main>
    </>
  );
}

export default App;
