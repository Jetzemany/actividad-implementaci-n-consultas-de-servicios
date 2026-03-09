import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function UserFindOne() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        axios.get(`https://fakestoreapi.com/users/${id}`)
            .then(res => {
                setUser(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                Swal.fire("Error", "No se pudo cargar la información del usuario", "error");
                navigate("/users"); 
            });
    }, [id, navigate]);

    if (loading) return <div>Cargando detalles...</div>;

    return (
        <div className="user-detail-card" style={styles.card}>
            <h1>Detalle del Usuario</h1>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Nombre:</strong> {user.name.firstname} {user.name.lastname}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Teléfono:</strong> {user.phone}</p>
            <p><strong>Ciudad:</strong> {user.address.city}</p>
            <button onClick={() => navigate("/users")}>Volver al listado</button>
        </div>
    );
}

const styles = {
    card: {
        padding: '20px',
        margin: '20px 0',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        backgroundColor: '#fff'
    }
};

export default UserFindOne;