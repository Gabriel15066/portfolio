import { Hero } from "./sections/hero";
import { Project } from "./sections/project";
import { Contact } from "./sections/contact";

function App() {
  return (
    <>
      <Hero />
      <main>
        <Project />
      </main>
      <Contact />
    </>
  );
}

export default App;
