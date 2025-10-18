import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
 import jsPDF from 'jspdf' 
 import { applyPlugin } from 'jspdf-autotable' 
 import { motion } from 'framer-motion';

 applyPlugin(jsPDF)
motion;

function Articles() {
  const [articles, setArticles] = useState([]);
  const [des, setDes] = useState(0);
  const filteredArticles = articles.filter(article => article.designation == des);
  const [etat, setEtat] = useState([]);
  const exportToPDF = () => {
  const doc = new jsPDF('landscape');
  doc.setFontSize(16);
  doc.text("Tableau des articles", 14, 20);
  
  const tableColumn = ["reference", "designation","ns","position","bureau","section","date"];
  const tableRows = articles.map((item) => [item.refernce, item.designation,item.n_serie,item.position,item.bureau,item.section,item.date_distribution]);

  doc.autoTable({
   

    head: [tableColumn],
    body: tableRows,
    startY: 30,
    theme: "grid",
    
  });

  doc.save("articles.pdf");
};



  useEffect(()=>{
axios.get('http://localhost:3001')
.then(result=>setArticles(result.data))
.catch(err=>console.log(err))

  },[])

 
  
  const handleDelete=(id)=>{
    axios.delete('http://localhost:3001/deleteArticle/'+id)
    .then(res=>{console.log(res)
    window.location.reload()
    })
    .catch(err=>console.log(err))
    }

  const affichertous = () => {setEtat(articles);}
  const filtrer = () => {setEtat(filteredArticles);}
     

  return (
    <div 
    

    
    className="d-flex vh-100 bg-primary justify-content-center align-items-center flex-wrap ">
      <motion.div
      initial={{ x: -100 , opacity: 0 }}
      animate={{ x: 0 ,opacity: 1}}
      transition={{ duration: 0.5 }}
      
      className="w-90 bg-white rounded p-3 m-1 shadow-lg">
       <Link to="/createArticle" className='btn btn-success'>Add +</Link>
        <button onClick={exportToPDF} className='btn btn-success ms-5'>pdf</button>
     
      <input  type="number"placeholder="entrez la designation   " className=" m-3 shadow-lg"
      onChange={(e) => setDes(e.target.value)  }
      

      />
         <button onClick={affichertous} className='btn btn-success ms-5'>AFFICHER TOUS</button>
         <button onClick={filtrer} className='btn btn-success ms-5'>FILTRER</button>
        <table className="table">
          <thead>
            <tr>
              <th>reference</th>
              <th>designation</th>
              <th>ns</th>
              <th>position</th>
              <th>bureau</th>
              <th>section</th>
              <th>date_distribution</th>
            
            </tr>
          </thead>
          <tbody>
            {etat.map((article)=>{
             return <tr>
               <td>{article.reference}</td>
               <td>{article.designation}</td>
               <td>{article.n_serie}</td>
               <td>{article.position}</td>
               <td>{article.bureau}</td>
               <td>{article.section}</td>
               <td>{article.date_distribution}</td>
               <td>
                 <Link to={`/updatearticle/${articles._id}`} className='btn btn-success m-1 bg-primary'>Update Article </Link>
     
                 <button className='btn btn-success m-1 bg-danger' onClick={()=>handleDelete(articles._id)}>Delete</button>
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

export default Articles;