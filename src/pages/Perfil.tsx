import {getUser} from "../utils/auth";

export default function Perfil() {
     const user = getUser();
  return (
    <div>
        
      <h1>Perfil</h1>
      <h2>Esta es la pagina de perfil</h2>
      <p>Página protegida</p>
      <p>Usuario: {" "} {user?.usuario}</p>
      <p>Rol: {" "} {user?.rol}</p>
      
    </div>
  );
}