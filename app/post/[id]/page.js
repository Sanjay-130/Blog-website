import Post from '@/components/Post';

export async function generateMetadata({ params }) {
    const id = params.id;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

    const post = await fetch(`${apiUrl}/post/${id}`)
        .then(res => res.json())
        .catch(err => {
            console.error("Error fetching post metadata:", err);
            return { title: 'Post Not Found' };
        });

    return {
        title: post?.title || 'SportsZone Post'
    }
}

export default function Page({ params }) {
    return <Post params={params} />
}