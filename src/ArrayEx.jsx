const ArrayEx = () => {
    const arr1=[10,20,30,40,50];
    
    console.log(arr1)
    for(let x of arr1)
    (
          console.log(x) //we can't write the for loop in jsx(return)
    )
      for(let x in arr1)
    {
        console.log(arr1[x])
    }
    
  return (
    <div>
      <h2>Array Elements using array:</h2>
      {arr1}
      <h2>Array Elements using map:</h2>
      <ul>
        {
            arr1.map((x)=>(<li style={{listStyleType:'none'}}>{x}</li>))
        }
      </ul>
      
    </div>
  )
}

export default ArrayEx