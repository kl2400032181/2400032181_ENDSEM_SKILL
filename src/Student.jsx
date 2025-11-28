import React from 'react'
import Productlist from './ProductList'
 
const Student = () => {
    const student={
        id : 2007,
        name:"Anki",
        age : 20
    }
    console.log(student)
    const products = [
        {pid:1,pname:"apple",price:100},
        {pid:2,pname:"banana",price:200},
        {pid:3,pname:"orange",price:300}
    ]
  return (
    <div>
      
        <h3>Single Student info 🧑‍🎓🧑‍🎓🧑‍🎓🧑‍🎓:</h3>
       
        Student ID:{student.id}<br/>
        Student Name:{student.name}  <br/>
        Student Age:{student.age} <br/>
        <h3>List of products 🍏🍏🍏🍏🍏 </h3>
        <Productlist  productData={products}/>

    </div>
  )
}

export default Student