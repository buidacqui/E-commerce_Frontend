import './App.css';
import CustomerRouters from './Routers/CustomerRouters';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import AdminRouters from './Routers/AdminRouters';


function App() {
  return (
    <div className="">
      <Routes>
        <Route path="/*" element={<CustomerRouters />}></Route>
        <Route path="/admin/*" element={<AdminRouters />}></Route>
      </Routes>
    </div>
  );
}

export default App;
