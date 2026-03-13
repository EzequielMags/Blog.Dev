import styles from "./card.module.css"
import imagemnotfound from "../../assets/image-teste.png"
import { motion } from "framer-motion";
import { Link } from "react-router"

export default function CardPost({post}) {

    if (!post) {
        return <p>papap</p>
    }
    
    return(
        <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.03 }}
        viewport={{ once: true }}
        className={styles.container}>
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
                    <div className={styles.divAutor}>
                      
                        <h3 className={styles.autor}>
                            {post.user.name}
                        </h3>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}


