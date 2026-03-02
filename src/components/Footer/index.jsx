import styles from "./footer.module.css"
import iconGitHub from "../../assets/github.png"
export default function Footer() {
    return(
        <footer className={styles.rodape}>
            <h1 className={styles.autor}>
                Ezequiel magoga
            </h1>

            <h2 className={styles.logo}>
                Blog.Dev
            </h2>

            <a className={styles.rd}><img src={iconGitHub} alt="Clique para entrar no meu github" /></a>
        </footer>
    )
}