import { Outlet } from "react-router-dom";

function Users() {
  return (
    <div className="material-card">
      <h1>Módulo de Gestión de Usuarios</h1>
      <hr style={{ margin: '20px 0' }} />
      
      {}
      <Outlet /> 
    </div>
  );
}

export default Users;