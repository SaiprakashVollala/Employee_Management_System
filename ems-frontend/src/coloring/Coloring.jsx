

export function Coloring(props){
    function handle(){
        alert("You are a Subscriber !")
    }
    const name = "krushna";
    const add= 1+2;
    return(
        <>
        <h1 className="title" style={{color:'red'}}>Title</h1>
        <h2 className="subtitle">Sub title</h2>
        <p className="paragraph">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem nesciunt veritatis voluptatem similique ipsam enim eum delectus quos commodi molestias debitis cumque voluptate iste, unde accusantium quo numquam. Incidunt, et?</p>
        <center><button onClick={handle}>Subscribe</button></center>
        <p>{name}</p>
        <p>{add}</p>
        <h1>STUDENT1 DETAILS:</h1>
        <p>FIRST Name:{props.Fn}</p>
        <p>LAST Name:{props.Ln}</p>
        <h1>STUDENT2 DETAILS:</h1>
        <p>Roll no:{props.student.rn}</p>
        <p>Id no:{props.student.id}</p>
        <h2>SKILLS:</h2>
       <h3>{props.data}</h3> 
         </>
    )
}