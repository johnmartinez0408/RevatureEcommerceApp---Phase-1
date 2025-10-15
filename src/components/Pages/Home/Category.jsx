const Category = (props)=>{

    const {name, image} = props.data;

    return (
        <div className=" col-md-4">
            <div className="card">
            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <img style={{width:"200px", height:"200px"}} src={image}/>
            </div>
            </div>
        </div>
    )
}

export default Category;