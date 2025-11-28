import React from 'react'

const Productlist = (props) => {
    const{productData} = props;
  return (
    <div>
      <table border={1}>
        <thead>
            <tr>
                <th>PID</th>
                <th>PNAME</th>
                <th>PrICE</th>
            </tr>
        </thead>
        <tbody>{
            productData.map((product,index) => (
                <tr key={index}>
                    <td>{product.pid}</td>
                    <td>{product.pname}</td>
                    <td>{product.price}</td>
                </tr>
            ))
            }
        </tbody>
      </table>
    </div>
  )
}

export default Productlist