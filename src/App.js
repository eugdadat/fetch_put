export default function App(){
  const updateUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/5104", 
        {
          method : "PUT",
          headers : {"Content-Type":"application/json"},
          body : JSON.stringify({
            name:"Fabio Leonardo",
            email:"fabioleo@gmail.com"
          })
        }
      )
      const data = await response.json();
          console.log("Usuário atualizado", data);
    } catch (error) {
      console.error("ERROR: erro na atualização", error);
    }
  } 
  return <button onClick={updateUser}>Atualizar</button>
}