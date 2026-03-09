import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; 
import Swal from "sweetalert2";

function UserList() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const getUsers = async () => {
        try {
            const response = await axios.get('https://fakestoreapi.com/users');
            setUsers(response.data);
        } catch (error) {
            Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    const handleDelete = (id) => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "El usuario será eliminado de la lista",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, borrar'
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`https://fakestoreapi.com/users/${id}`)
                    .then(() => {
                        setUsers(users.filter(user => user.id !== id));
                        Swal.fire('¡Eliminado!', 'Usuario borrado con éxito.', 'success');
                    });
            }
        });
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Lista de Usuarios</h1>
                <button 
                    className="btn btn-primary" 
                    onClick={() => navigate("/users/create")}
                >
                    + Nuevo Usuario
                </button>
            </div>

            <table className="user-table material-table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name.firstname} {user.name.lastname}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td className="actions-cell">
                                <button 
                                    className="btn btn-view" 
                                    style={{ marginRight: '8px' }}
                                    onClick={() => navigate(`/users/${user.id}`)}
                                >
                                    Ver
                                </button>
                                <button 
                                    className="btn btn-danger" 
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Borrar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserList;