import { CORE_CONCEPTS } from "./data";
import Header from "./components/Header/Header.jsx"
import CoreConcepts from "./components/CoreConcepts/CoreConcepts.jsx";


function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((concept) => {
              return (
                <li>
                  <CoreConcepts {...concept}/>
                </li>
              );
            })} 
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
