
import Pets from "./pages/Pets";
import AddPet from "./pages/AddPet";
import PetDetails from "./pages/PetDetails";
import AdoptPet from "./pages/AdoptPet";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import Services from "./pages/Services";
import Home from "./pages/Home";
import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import MyApplications from "./pages/MyApplications";
function App() {
  const path = window.location.pathname;
  const user = JSON.parse(localStorage.getItem("user") || "null");

const handleUserLogout = () => {
  localStorage.removeItem("userToken");
  localStorage.removeItem("user");
  window.location.href = "/";
};
  const petId = path.startsWith("/pets/")
    ? path.split("/")[2]
    : null;

  const adoptId = path.startsWith("/adopt/")
    ? path.split("/")[2]
    : null;

  return (
    <div>
      <header className="navbar">
        <div className="logo">🐾 PetCare</div>

      
<nav>
  <a href="/">Home</a>
  <a href="/pets">Adopt</a>
  <a href="/add-pet">Add Pet</a>
  <a href="/services">Services</a>

  {user && (
    <a href="/my-applications">My Applications</a>
  )}

  {user ? (
    <>
      <span className="navbar-user">
        Hi, {user.name}
      </span>

      <a href="/admin/login">Admin Login</a>

      <button
        className="navbar-logout"
        onClick={handleUserLogout}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <a href="/login">User Login</a>
      <a href="/register">Register</a>
      <a href="/admin/login">Admin Login</a>
    </>
  )}
</nav>

      </header>

      <main>

        {path === "/login" ? (
          <UserLogin />
        ) : path === "/register" ? (
          <UserRegister />
          ) : path === "/my-applications" ? (
            <MyApplications />
        ) :
          path === "/admin/login" ? (
          <AdminLogin />
        ) : path === "/admin" ? (
          localStorage.getItem("adminToken") ? (
            <AdminDashboard />
          ) : (
            <AdminLogin />
          )
        ) : path === "/services" ? (
          <Services />
        ) : path === "/add-pet" ? (
          <AddPet />
        ) : adoptId ? (
          <AdoptPet />
        ) : petId ? (
          <PetDetails petId={petId} />
        ) : path === "/pets" ? (
          <Pets />
        ) : (
          <Home />
        )}
      </main>
    </div>
  );
}

export default App;
