import connectMongo from "@/utils/connectMongo";
import PostModel from "@/models/postModel";

export async function GET() {
    try {
        await connectMongo();

        // Check if posts exist to avoid duplicates (optional, but good for safety)
        const count = await PostModel.countDocuments();
        if (count > 0) {
            return Response.json({ message: 'Database already seeded' });
        }

        const sportsPosts = [
            {
                title: "Championship Finals: Underdogs Take the Gold",
                description: "In a stunning upset that will be remembered for decades, the underdog team managed to secure victory in the final minutes of the game. The stadium erupted as the winning goal was scored.",
                image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop", // Basketball
                created_at: new Date().toISOString()
            },
            {
                title: "Top 10 Training Tips for Marathon Runners",
                description: "Preparing for a marathon requires dedication, nutrition, and a solid training plan. Here are the top 10 tips from elite coaches to help you cross the finish line with a personal best.",
                image: "https://images.unsplash.com/photo-1552674605-469523254d5d?q=80&w=800&auto=format&fit=crop", // Running
                created_at: new Date().toISOString()
            },
            {
                title: "The Evolution of Basketball Tactics",
                description: "From the traditional center-focused game to the modern era of three-point ease, basketball strategies have evolved significantly. We analyze the key changes that have shaped the sport.",
                image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop", // Basketball hoop
                created_at: new Date().toISOString()
            },
            {
                title: "Tennis Star Announces Shocking Retirement",
                description: "After a glittering career spanning over 15 years, the former world number one has announced their retirement from professional tennis, citing a desire to focus on family and new ventures.",
                image: "https://images.unsplash.com/photo-1622163642998-1ea31696b0c6?q=80&w=800&auto=format&fit=crop", // Tennis
                created_at: new Date().toISOString()
            },
            {
                title: "Formula 1: The Race for the Title Heats Up",
                description: "With only three races left in the season, the driver championship is closer than ever. Analyzing the track conditions and team strategies for the upcoming Grand Prix.",
                image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop", // F1 Car
                created_at: new Date().toISOString()
            },
            {
                title: "Understanding the Offside Rule in Soccer",
                description: "It is one of the most debated rules in sports. We break down the offside rule in soccer with clear examples and diagrams to help you understand every referee call.",
                image: "https://images.unsplash.com/photo-1579952363873-27f3bade8f55?q=80&w=800&auto=format&fit=crop", // Soccer Ball
                created_at: new Date().toISOString()
            }
        ];

        await PostModel.insertMany(sportsPosts);

        return Response.json({ message: 'Database seeded successfully with sports content!' });
    } catch (error) {
        return Response.json({ message: error.message }, { status: 500 });
    }
}
