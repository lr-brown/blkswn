
import WorksView from "./sections/works"
import AboutView from "./sections/about"
import Header from "./sections/header"

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
      >
        <AboutView />
        <WorksView />
      </main>
    </>
  )
}

export default App
