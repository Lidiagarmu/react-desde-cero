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
    description: 'Administradora de sistemas',
    image: userImg
   },
]

export const Section = () => {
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
            </div>
            )
       })
    }
   </section>
  )
}



