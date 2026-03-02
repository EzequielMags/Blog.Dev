import MenuLink from "../MenuLink"
import styles from "./header.module.css"

export default function Header() {
    return(
        <header className={styles.cabecalho}>
            <div>
                <h1 className={styles.titulo}>
                    Blog.dev
                </h1>
            </div>
            <div >
                <nav className={styles.links}>
                    <MenuLink pagina="/" nome="Home"/>
                    <MenuLink pagina="/about" nome="About"/>
                </nav>
            </div>

        </header>
    )
}