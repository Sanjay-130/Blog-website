"use client"
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then(res => setPosts(res))
      .catch(error => console.error('Error fetching posts:', error));
  }, []);

  const searchPost = (e) => {
    if (e.type == 'keydown' && e.key !== 'Enter') {
      return;
    }

    setSearch(true);
    fetch('/api/posts?q=' + encodeURIComponent(query))
      .then((res) => res.json())
      .then(res => setPosts(res))
      .finally(() => setSearch(false))

  }

  return (
    <>
      <div className="bg-sports-dark text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-heading font-bold mb-4 uppercase tracking-widest text-sports-accent">
            Unleash the Passion
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            The latest news, scores, and analysis from the world of sports.
          </p>
          <div className="flex justify-center max-w-md mx-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={searchPost}
              disabled={search}
              ref={inputRef}
              type="text"
              className="w-full px-6 py-3 rounded-l-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-sports-accent"
              placeholder="Search teams, players..."
            />
            <button
              onClick={searchPost}
              disabled={search}
              className="bg-sports-secondary hover:bg-red-700 text-white px-8 py-3 rounded-r-full font-bold uppercase transition-colors"
            >
              {search ? '...' : 'Search'}
            </button>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8 border-b-2 border-sports-light pb-4">
          <h3 className="text-3xl font-heading font-bold text-sports-dark uppercase border-l-8 border-sports-primary pl-4">Latest Action</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link href={"/post/" + post._id} key={post._id} className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100 flex flex-col h-full">
              <div className="relative h-56 overflow-hidden">
                <Image
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src={post.image}
                  alt={post.title || "Post Image"}
                  width={800}
                  height={300}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h2 className="text-xl font-bold mb-3 text-sports-dark group-hover:text-sports-primary transition-colors line-clamp-2">{post.title}</h2>
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow text-sm">{post.short_description}</p>
                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 font-semibold uppercase">
                  <span>Read More</span>
                  <span className="text-sports-secondary">Active</span>
                </div>
              </div>
            </Link>
          ))}
          {posts.length === 0 && query && <p className="col-span-full text-center text-xl text-gray-500 mt-8">No posts found for <b>{query}</b></p>}
          {posts.length === 0 && !query && <p className="col-span-full text-center text-xl text-gray-500 mt-8">Loading or no posts available...</p>}
        </div>
      </main>
    </>
  )
}
