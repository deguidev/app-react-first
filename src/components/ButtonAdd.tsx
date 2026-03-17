import { useState } from "react"

type Props = {
    children:  React.ReactNode
    onClick: () => void
    
}


function ButtonAdd(props: Props) {
    const {children, onClick} = props

    const handleClick = () =>{
        console.log('ddddddddd')
    }
    return (
        <button 
        type="button"
        onClick={onClick}
        className={`btn btn-primary`}
        >
            {children}
        </button>
    )
}

export default ButtonAdd