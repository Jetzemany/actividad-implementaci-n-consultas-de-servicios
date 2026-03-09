import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function UserCreate() {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        firstname: "",
        lastname: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Object.values(formData).some(field => field.trim() === "")) {
            return Swal.fire({
                icon: "error",
                title: "Campos incompletos",
                text: "Todos los campos son obligatorios para el registro.",
            });
        }

        try {
            const response = await axios.post("https://fakestoreapi.com/users", {
                email: formData.email,
                username: formData.username,
                password: formData.password,
                name: {
                    firstname: formData.firstname,
                    lastname: formData.lastname
                },
                address: {
                    city: 'kilcoole',
                    street: '7835 new road',
                    number: 3,
                    zipcode: '12926-3874',
                    geolocation: { lat: '-37.3159', long: '81.1496' }
                },
                phone: '1-570-236-7033'
            });

            if (response.status === 200 || response.status === 201) {
                Swal.fire({
                    icon: "success",
                    title: "Usuario Creado",
                    text: `El usuario ${formData.username} ha sido registrado exitosamente (Simulado).`,
                });
                navigate("/users"); 
            }
        } catch (error) {
            Swal.fire("Error", "No se pudo procesar la solicitud", "error");
        }
    };

    return (
        <div className="container" style={{ maxWidth: '500px', marginTop: '20px' }}>
            <div className="card" style={styles.card}>
                <h2>Registrar Nuevo Usuario</h2>
                <hr />
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.row}>
                        <input 
                            name="firstname" placeholder="Nombre" 
                            style={styles.input} onChange={handleChange} 
                        />
                        <input 
                            name="lastname" placeholder="Apellido" 
                            style={styles.input} onChange={handleChange} 
                        />
                    </div>
                    <input 
                        name="email" type="email" placeholder="Correo Electrónico" 
                        style={styles.input} onChange={handleChange} 
                    />
                    <input 
                        name="username" placeholder="Nombre de Usuario" 
                        style={styles.input} onChange={handleChange} 
                    />
                    <input 
                        name="password" type="password" placeholder="Contraseña" 
                        style={styles.input} onChange={handleChange} 
                    />
                    
                    <div style={styles.actions}>
                        <button type="button" onClick={() => navigate("/users")} style={styles.btnCancel}>
                            Cancelar
                        </button>
                        <button type="submit" style={styles.btnSave}>
                            Guardar Usuario
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
const styles = {
    card: {
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
        backgroundColor: '#fff'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        marginTop: '20px'
    },
    row: {
        display: 'flex',
        gap: '10px'
    },
    input: {
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '16px',
        width: '100%',
        boxSizing: 'border-box'
    },
    actions: {
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '10px'
    },
    btnSave: {
        backgroundColor: '#1976d2',
        color: 'white',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    btnCancel: {
        backgroundColor: '#e0e0e0',
        color: '#333',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '6px',
        cursor: 'pointer'
    }
};

export default UserCreate;