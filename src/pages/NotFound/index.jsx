import Footer from "../../components/Footer"
import MenuLink from "../../components/MenuLink"
import styles from "./notfound.module.css"

export default function NotFound() {
    return (
    <>
    <section className={styles.container}>
        <h1>Opa Dev, vc teve um ERRO 404 :(</h1>
        <MenuLink  pagina="/" nome="Voltar para a página Inicial"/>
    </section>
    <Footer />
    </>
    )
}