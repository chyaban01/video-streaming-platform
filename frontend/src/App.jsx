import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Upload from "./pages/Upload";
import Watch from "./pages/Watch";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Subscription from "./pages/Subscription";
import Payment from "./pages/Payment";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route
    path="/home"
    element={
        <ProtectedRoute>
            <Home />
        </ProtectedRoute>
    }
/>
<Route path="/register" element={<Register />} />
<Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>

    </BrowserRouter>

  );

}

export default App;