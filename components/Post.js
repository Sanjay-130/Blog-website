"use client"
import { useEffect, useState } from "react"
import Image from "next/image";

export default function Post({ params }) {
    const id = params.id;
    const [post, setPost] = useState(null);

    useEffect(() => {
        fetch(process.env.NEXT_PUBLIC_API_URL + '/post/' + id)
            .then(res => res.json())
            .then(res => setPost(res))
    }, [])

    if (!post) {
        return <div className="container mx-auto px-4 py-12 text-center text-xl text-gray-500">Loading highlight...</div>
    }

    return (
        <main className="container mx-auto px-4 py-12 max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-sports-dark uppercase leading-tight">{post.title}</h2>
            <div className="flex items-center text-gray-500 mb-8 space-x-4 text-sm font-semibold uppercase">
                <span className="text-sports-secondary">SportsZone</span>
                <span>•</span>
                <span>{post.created_at_formatted}</span>
            </div>
            <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden shadow-xl">
                {post.image && <Image src={post.image} alt={post.title} layout="fill" objectFit="cover" className="hover:scale-105 transition-transform duration-700" />}
            </div>
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
                <p>{post.description}</p>
            </div>
        </main>
    )
}