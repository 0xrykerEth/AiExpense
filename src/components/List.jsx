
const List = ({info})=> {
    return(
        <div className="list">
            {info.map((item,index) => {
                return (<div className="index" key={index} >
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <p>{item.amount}</p>
                    <p>{item.date}</p>
                    <p>{item.input}</p>
                </div>
                )
            })}
        </div>
    )
}

export default List;