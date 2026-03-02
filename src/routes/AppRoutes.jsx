import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AppLayout from "../layout";
import PostCard from "../pages/PostCard";

export default function AppRoutes() {
    return (
        
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Home />}/>
                    <Route path="/about" element={""}/>
                </Route>
                    <Route path="/blog-post/:slug" element={<PostCard />}/>
            </Routes>       
    )
}