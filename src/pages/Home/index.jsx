
import CardContainer from "../../components/CardContainer"
import styles from "./home.module.css"

export default function Home() {

    

    return (
        <main>
            <div className={styles.containerInput}>
                <input type="text" className={styles.input} placeholder="pesquise o seu post aqui...."/>
            </div>
            
                <CardContainer  />
                
        </main>
    )
}