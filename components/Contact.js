"use client"
import { useState } from "react"

export default function Contact() {
    const [inputs, setInputs] = useState({});
    const [message, setMessage] = useState("");

    const handleInput = (e) => {
        setInputs((state) => { return { ...state, [e.target.name]: e.target.value } })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(process.env.NEXT_PUBLIC_API_URL + '/enquiry', {
            method: 'POST',
            body: JSON.stringify(inputs)
        })
            .then((res) => res.json())
            .then((res) => {
                setMessage(res.message);
                setInputs({});
                setTimeout(() => {
                    setMessage("")
                }, 3000)
            })
    }

    return <main className="container mx-auto px-4 py-12 max-w-2xl">
        <h2 className="text-4xl font-heading font-bold mb-8 text-center text-sports-dark uppercase">Get in Touch</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-lg p-8 border-t-4 border-sports-primary">
            <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 font-bold mb-2 uppercase text-sm">Name</label>
                <input type="text" name="name" onChange={handleInput} id="name" value={inputs.name ?? ""} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-sports-primary transition-colors" placeholder="Your Name" />
            </div>
            <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-bold mb-2 uppercase text-sm">Email</label>
                <input type="email" name="email" onChange={handleInput} id="email" value={inputs.email ?? ""} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-sports-primary transition-colors" placeholder="your@email.com" />
            </div>
            <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-bold mb-2 uppercase text-sm">Message</label>
                <textarea id="message" name="message" onChange={handleInput} value={inputs.message ?? ""} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-sports-primary transition-colors" rows="5" placeholder="Your message..."></textarea>
            </div>
            <button type="submit" className="w-full bg-sports-secondary hover:bg-red-700 text-white font-bold py-3 px-4 rounded uppercase tracking-wider transition-colors shadow-lg">Submit Enquiry</button>
            {message && <div className="mt-4 p-4 bg-green-100 text-green-700 text-center rounded font-semibold">{message}</div>}
        </form>
    </main>
}