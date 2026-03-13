import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AppLayout from "../layout";
import PostCard from "../pages/PostCard";
import NotFound from "../pages/NotFound";
import About from "../pages/About";

export default function AppRoutes() {
    return (
        
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Home />}/>
                    <Route path="/about" element={<About />}/>
                </Route>
                    <Route path="/blog-post/:slug" element={<PostCard />}/>
                    <Route path="/notFound" element={<NotFound />}/>
                    <Route path="*" element={<NotFound />} />
            </Routes>       
    )
}