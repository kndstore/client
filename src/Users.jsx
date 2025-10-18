import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
 import jsPDF from 'jspdf' 
 import { applyPlugin } from 'jspdf-autotable' 
 import { motion } from 'framer-motion';


 
  
 applyPlugin(jsPDF)
motion;
function Users() {
  const [users, setUsers] = useState([]);
  const [minAge, setMinAge] = useState(0);
   const [nom, setNom] = useState(0);
  const filteredUsers = users.filter(user => user.age == minAge);
  const filtrer_par_nom = users.filter(user => user.name == nom);
  const [etat, setEtat] = useState([]);
  const exportToPDF = () => {
  const doc = new jsPDF('landscape');
  doc.setFontSize(16);
  doc.text("Tableau des utilisateurs", 14, 20);
  doc.text("Tableau des utilisateurs", 50, 10);
  const tableColumn = ["Nom", "Email","Age"];
  const tableRows = etat.map((item) => [item.name, item.email,item.age]);
 

  doc.autoTable({
   

    head: [tableColumn],
    body: tableRows,
    startY: 30,
    theme: "grid",
    
  });

  doc.save("Utilisateurs.pdf");
};



  useEffect(()=>{
axios.get('http://localhost:3001')
.then(result=>setUsers(result.data))
.catch(err=>console.log(err))

  },[])

 
  
  const handleDelete=(id)=>{
    axios.delete('http://localhost:3001/deleteUser/'+id)
    .then(res=>{console.log(res)
    window.location.reload()
    })
    .catch(err=>console.log(err))
    }

  const affichertous = () => {setEtat(users);}
  const filtrer = () => {setEtat(filteredUsers);}
  const FILTRAGE = () => {setEtat(filtrer_par_nom);}

  return (
    <div 
    

    
    className="d-flex vh-90 bg-primary justify-content-center align-items-center flex-wrap ">
      <motion.div
      initial={{ x: -100 , opacity: 0 }}
      animate={{ x: 0 ,opacity: 1}}
      transition={{ duration: 0.5 }}
      
      className="w-90 bg-white rounded p-3 m-1 shadow-lg d-flex justify-content-evenly align-items-center flex-wrap">
       <Link to="/create" className='btn btn-success'>Add +</Link>
       
       <button onClick={affichertous} className='btn btn-success ms-5'>AFFICHER TOUS</button>
       <button onClick={filtrer} className='btn btn-success ms-5'>FILTRER par age</button>
      <input  type="number"placeholder="entrez l'age   " className=" m-3 shadow-lg"
        onChange={(e) => setMinAge(Number(e.target.value))  }/>
     
       <button onClick={FILTRAGE} className='btn btn-success ms-5'>FILTRER par nom</button>
      
      
       <select
  id="fruitSelect"
  className="form-select"
  value={nom}
  onChange={(e) => setNom(e.target.value)}
>
  <option value="">-- Select --</option>
  {users.map((user, index) => (
    <option key={index} value={user.name}>
      {user.name}
    </option>
  ))}
</select>



       <button onClick={exportToPDF} className='btn btn-success ms-5'>pdf</button>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {etat.map((user)=>{
             return <tr>
               <td>{user.name}</td>
               <td>{user.email}</td>
               <td>{user.age}</td>
               <td>
                 <Link to={`/update/${user._id}`} className='btn btn-success m-1 bg-primary'>Update User </Link>
     
                 <button className='btn btn-success m-1 bg-danger' onClick={()=>handleDelete(user._id)}>Delete</button>
                </td>
              </tr>
            })
            }
          </tbody>
        </table>
      </motion.div>


      
    </div>
  );
}

export default Users;