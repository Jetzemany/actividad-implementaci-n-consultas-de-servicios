import { useAuth } from "../security/authContext";
import { useNavigate } from "react-router-dom"; 

function Dashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="material-card">
            <h1>Dashboard</h1>
            
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                {}
                <button 
                    className="btn btn-primary" 
                    onClick={() => navigate("/users")}
                >
                    Gestionar Usuarios
                </button>

                {}
                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Dashboard;