import './style.css'

export const Card = ({images, title, description}) => {
    return(
        <div className="card">
            <img src={images} alt="" />
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}   