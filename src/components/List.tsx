import { useState, type MouseEvent } from "react"

type Props = {
    data: string[]
    onSelect?: (elemento:string) => void
}

function List({data, onSelect}: Props) {

    const [index, setIndex] =useState(1)

    const handleClick = (e:string, i:number) =>{
        console.log(i)
        setIndex(i)
        onSelect?.(e)
        console.log(e)
    }

    return (
        <ul className ="list-group">
            {data.map((elemento, i) => (
                <li 
                onClick={()=>handleClick(elemento,i)} 
                key={elemento} 
                className={`list-group-item ${ index == i ? 'active':'' }`} >
                    {elemento}
                </li>
            ))}
        </ul>
    )
}

export default List