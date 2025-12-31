export default function ProductCard (props) {
    return (
        <div>
            <h1>{props.name}</h1>
            <img src={props.img} />
            <h3>{props.price}</h3>
            <button>buy now</button>

        </div>
    )
}
    