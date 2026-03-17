interface TituloProps {
    nombre: string;
    apellido: string;
    edad: number;
}

function Titulo( {nombre, apellido, edad}: TituloProps ){
    return (
      <div className="card text-center">
        <div className="card-body">
          <h1>Hello, {nombre} {apellido} de {edad} años</h1>
        </div>
      </div>
    );
  }
  
  export default Titulo;