import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import Inventory from "./pages/Inventory"
import RemovedItems from "./pages/RemovedItems"
import RemainingItems from "./pages/RemainingItems"
import AddNewItems from "./pages/AddNewItems"

function App() {

  return (
    <>
      <Router>
        <div>
          <nav>
            <ul>
              <li>
                <Link to="/inventory">Inventory</Link>
              </li>
              <li>
                <Link to="/removeItems">Removed Items</Link>
              </li>
              <li>
                <Link to="/remainingItems">Remaining Items</Link>
              </li>
              <li>
                <Link to="/">Add New Items</Link>
              </li>
            </ul>
          </nav>
            <Routes>
              <Route path="/inventory" element={<Inventory />}></Route>
              <Route path="/removeItems" element={<RemovedItems />}></Route>
              <Route path="/remainingItems" element={<RemainingItems />}></Route>
              <Route path="/" element={<AddNewItems />}></Route>
           </Routes>
        </div>
      </Router>
    </>
  )
}

export default App;
