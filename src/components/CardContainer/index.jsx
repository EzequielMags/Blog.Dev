import { useEffect, useState } from "react"
import CardPost from "../Card";
import styles from "./CardContainer.module.css"
import Loading from "../Loading";
export default function CardContainer({ pesquisa }) {
    const [posts, setPosts] = useState([])
    
    useEffect(() => {
        fetch("https://dev.to/api/articles")
        .then(response => response.json())
        .then(dados => setPosts(dados))
    }, [])
    
    
    if(!posts.length) {
        return <Loading />
    }
   

    return(
<div className={styles.container}>
        
        {posts.filter((post) => post.title.toLowerCase().includes(pesquisa))
        .map((post) => (
            
                <CardPost
                    key={post.id}
                    post={post}
                />
            ))}
        
            
        </div>
    )
}