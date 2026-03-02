import styles from "./card.module.css"
import imagemnotfound from "../../assets/image-teste.png"
import { Link } from "react-router"
export default function CardPost({post}) {
    return(
        <div className={styles.container}>
            <img src={post.cover_image ? post.cover_image : imagemnotfound } alt="Imagem do Artigo" className={styles.image}/>
            <div className={styles.body}>
                <div className={styles.conteudo}>
                    <h2 className={styles.titulo}>
                        {post.title}
                    </h2>
                    <p className={styles.descricao}>
                        {post.description}
                    </p>
                </div>
                <div className={styles.divLink}>
                    <Link to={`/blog-post/${post.slug}`} className={styles.botao}>
                        Ler Mais
                    </Link>

                <h3 className={styles.autor}>
                    {post.user.name}
                </h3>
                </div>
            </div>
        </div>
    )
}


