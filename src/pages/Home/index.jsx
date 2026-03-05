
import { useState } from "react"
import CardContainer from "../../components/CardContainer"
import styles from "./home.module.css"

export default function Home() {

    const [search, setSearch] = useState("")

    return (
        <main>
            <div className={styles.containerInput}>
                <input type="text" className={styles.input} placeholder="pesquise o seu post aqui...." onChange={(e) => setSearch(e.target.value)}/>
            </div>
            
                <CardContainer pesquisa={search} />
                
        </main>
    )
}