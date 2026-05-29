import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateDiscussion from "./pages/CreateDiscussion";
import DiscussionDetails from "./pages/DiscussionDetails";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import MainLayout from "./components/MainLayout";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Protected><MainLayout /></Protected>}>
        <Route index element={<Dashboard />} />
        <Route path="create" element={<CreateDiscussion />} />
        <Route path="discussion/:id" element={<DiscussionDetails />} />
        <Route path="chat" element={<Chat />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
