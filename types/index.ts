import { MouseEventHandler } from "react";

export  interface customButtonProps {
    title : string;
    btnType?: 'button' | 'submit'
    containerStyles ?: string;
    handleClick ?: MouseEventHandler<HTMLButtonElement>;
}



export interface manufacturerProps {
    manufacturer : string;
    setManufacturer : (manufacturer : string) => void;
}