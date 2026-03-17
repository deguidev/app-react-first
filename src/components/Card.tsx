import { Fragment } from "react/jsx-runtime";

interface CardProps {
    children: React.ReactNode; //children es un prop que se usa para pasarle un componente hijo a otro componente
}

function Card(props:CardProps){
    const {children} = props;
    return (
        <div className="card" style={{ width: '18rem' }}>
        <div className="card-body">
            {children}
        </div>
      </div>
    );
}

interface CardBodyProps {
    titulo: string;
    subtitulo: string;
    texto: string;
    enlace1?: string;
    enlace2?: string;
}

export function CardBody(props:CardBodyProps){
    const {titulo, subtitulo, texto, enlace1, enlace2} = props; //desestructuración de props
    return (
        <Fragment>
            <h5 className="card-title">{titulo}</h5>
            <h6 className="card-subtitle mb-2 text-muted">{subtitulo}</h6>
            <p className="card-text">{texto}</p>
            <a href={enlace1} className="card-link">más información</a>
            <a href={enlace2} className="card-link">más información</a>
        </Fragment>
    );
}

export default Card;