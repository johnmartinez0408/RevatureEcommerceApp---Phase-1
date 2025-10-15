const Category = (props)=>{

    const {title, description, price, images, category } = props.data;

    return (
        <div className=" col-md-3" style={{marginBottom:"20px"}}>
            <div className="card">
            <div className="card-body text-center">
                <h5 className="card-title">{title}</h5>
                <span class="badge badge-secondary">{category?.name}</span>
                <img style={{width:"200px", height:"200px"}} src={images[0]}/>
                <h4>${price}</h4>
                <a className="btn btn-primary" href="#">View Details</a>
            </div>
            </div>
        </div>
    )
}

export default Category;