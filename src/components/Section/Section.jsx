import userImg from '/src/assets/user.png'
import './Section.css'

const users = [
   {
    id:1,
    name: 'Lidia García',
    description: 'Desarrolladora web',
    image: userImg
   },
    {
    id:2,
    name: 'Roberto López',
    description: 'Analista de datos',
    image: userImg
   },
    {
    id:3,
    name: 'Silvia Martínez',
    description: 'Admin sistemas',
    image: userImg
   },
]

export const Section = () => {

        //las funciones se meten dentro del componente antes del return
        //funcion para manejar el click del boton
        const handleClick = (name) => {
            console.log(`Contactando a ${name}`); 
        }

  return (
   <section>
    {
       users.map(user => 
       {
        return (
            <div className='card' key={user.id}>
                    <img className='image' src={user.image} alt="user" />
                    <h2 className='name'>{user.name}</h2>
                    <p className='description'>{user.description}</p>
                    <button id={user.id} onClick={() => handleClick(user.name)}>Contactar</button>
            </div>
            )
       })
    }
   </section>
  )
}



