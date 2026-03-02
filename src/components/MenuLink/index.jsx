import styles from "./menulink.module.css"
import { NavLink } from "react-router";

export default function MenuLink({pagina, nome}) {
    
    
    return <NavLink to={pagina} className={`${styles.link}`} >
        {nome}
    </NavLink>
} 