import { useState } from "react"

type Props = {
    children:  React.ReactNode
}


function Button(props: Props) {

    const [isLoading,setIsLoading] = useState(false)

    const handleClick = () =>{
        console.log('ddddddddd')
        setIsLoading(!isLoading)
    }
    
    const {children} = props
    return (
            <button 
            type="button"
            onClick={()=>handleClick()}
            disabled={isLoading}
            className={`btn  ${ isLoading? 'btn-secondary':'btn-primary' }`}
            >
                {isLoading ? 'Cagando.....': children}
            </button>
    )
}

export default Button