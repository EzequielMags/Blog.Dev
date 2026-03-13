import loadingIcon from "../../assets/load.webp"
import styles from "./loading.module.css"
export default function Loading() {
    return(
    <div className={styles.container}>
        <img src={loadingIcon}/>
        <p>Codificando os posts...</p>
    </div>
    )
}