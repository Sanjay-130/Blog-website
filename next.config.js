const nextConfig = {
    env: {
        MONGO_URI: 'mongodb://localhost:27017/sports_blog',
        NEXT_PUBLIC_API_URL: 'http://localhost:3000/api',
    },
    images: {
        domains: ['images.unsplash.com', 'encrypted-tbn0.gstatic.com']
    }
}

module.exports = nextConfig
