import Card from './components/Card';
import { CardBody } from './components/Card';
import List from './components/List';
import Button from './components/Button';
import Texto from './components/Texto';
import ButtonAdd from './components/ButtonAdd';
import { useState } from 'react';


function App(){
  const [list, setList] = useState([
    'Goku',
    'Tanjiro',
    'Eren'
])
  const handleAddItem = () => {
    setList([...list, 'Minios'])
  }

  const handleDelItem = () => {
    setList(list.slice(0, -1))
  }

  const handleSelect = (elemento:string) => {
      console.log('imprimiendo', elemento)
  }
  const handleSelect2 = (elemento:string) => {
    console.log('Mostradno', elemento)
}
  return (
    <Card>

      <ButtonAdd onClick={handleAddItem}>
        Agregar
      </ButtonAdd>

      <ButtonAdd onClick={handleDelItem}>
        Eliminar
      </ButtonAdd>
      <CardBody 
      titulo={'Me esta encantando React'} 
      subtitulo={'React es un framework para crear interfaces de usuario'} 
      texto={'React es un framework para crear interfaces de usuario'} 
      enlace1={'Enlace 1'} 
      enlace2={'Enlace 2'} />
      <List data={list} onSelect={handleSelect} />
      {/* <List data={list} onSelect={handleSelect2} />*/}
      <Button>
        <Texto/>
      </Button>
    </Card>
  );
}

export default App;