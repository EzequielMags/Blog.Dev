import { useNavigate, useParams } from "react-router-dom"
import styles from "./postcard.module.css"
import { useEffect, useState } from "react"
import Footer from "../../components/Footer"
import NotFound from "../NotFound"

export default function PostCard() {

    const [posts, setPosts] = useState([])

    const navigate = useNavigate()

    useEffect(() => {
        fetch("https://dev.to/api/articles")
            .then(response => response.json())
            .then(dados => setPosts(dados))
    }, [])

    const { slug } = useParams()

    const post = posts.find(p => p.slug === slug)

    return (
        <>
            <main className={styles.container}>
                {!post ? (
                    navigate("/notfound")

                
                ) : (
                    <>
                        <div className={styles.containerBanner}>
                            <img className={styles.banner} src={post.social_image} alt={post.title} />
                        </div>
                        
                            <h1 className={styles.title}>{post.title}</h1>
                    
                            <p className={styles.description}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque efficitur libero risus, nec commodo nisi sagittis dapibus. Aenean aliquet interdum ullamcorper. Praesent sodales ultricies mi, et imperdiet ligula molestie a. Fusce efficitur efficitur ornare. Nulla vehicula, mi sit amet gravida elementum, dui justo vestibulum purus, id sodales purus quam quis lorem. Donec tellus libero, euismod at commodo quis, dignissim gravida arcu. In eros velit, sollicitudin at nulla nec, varius porttitor dui. Etiam a felis condimentum, efficitur diam ac, convallis diam. Etiam volutpat dictum pulvinar. Vivamus ultricies a risus eu congue. Etiam sodales eleifend eros quis auctor.
                                Nam sit amet porta justo. Morbi ex elit, dignissim in leo et, suscipit lacinia ex. Vivamus vitae nulla leo. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Ut at malesuada libero, eget volutpat risus. Sed tincidunt lacus urna, in cursus est sollicitudin sit amet. Cras rhoncus risus dapibus justo tristique, et vestibulum libero ullamcorper. Vivamus et pharetra lorem, a congue quam. Nullam tincidunt, lacus at viverra lobortis, magna quam placerat mi, in venenatis leo sem quis leo. Morbi suscipit vitae felis vitae laoreet. Donec ut tempor ligula. Vivamus justo est, condimentum sit amet lacinia sed, tempus sed orci. Quisque pharetra facilisis lobortis.
                                Sed tellus nunc, commodo eget metus elementum, auctor mattis est. Etiam rhoncus, sem eget lacinia varius, nunc ipsum consectetur neque, in ultricies erat augue id lacus. Integer eget est augue. Nullam facilisis eros neque, non interdum est dignissim consectetur. Maecenas eget consequat erat, ac cursus mi. Donec mattis augue felis, in maximus urna semper eu. Etiam facilisis sed diam sed faucibus. Suspendisse sodales blandit rutrum. Cras elit neque, accumsan vel quam ut, scelerisque feugiat turpis. Proin dignissim, lorem vitae porta porta, dolor massa semper dolor, sagittis placerat turpis justo a diam. Donec ex sem, luctus at justo pretium, lacinia egestas libero. Proin vel fringilla nulla.
                            </p>
                            <p className={styles.url}>
                                for more details: <a href={post.url}>{post.url}</a>
                            </p>
                    
                        <button className={styles.botao} onClick={() => navigate("/")}>
                            Voltar
                        </button>
                    </>
                )}
            </main>
            <Footer/>
        </>
    )
}