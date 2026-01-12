"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
    Plus,
    Trash2,
    Image as ImageIcon,
    LayoutDashboard,
    Settings,
    LogOut,
    Users,
    Calendar,
    Mail,
    Search,
    Edit,
    CheckCircle,
    Clock,
    TrendingUp,
    Globe,
    Bell,
    ChevronRight,
    Filter,
    MoreHorizontal,
    Star,
    Shield,
    Save
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Section = "overview" | "gallery" | "workshops" | "artists" | "messages" | "settings";

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<Section>("overview");
    const [isLoaded, setIsLoaded] = useState(false);
    const [selectedMessageId, setSelectedMessageId] = useState<number | null>(null);

    // Persisted Data
    const [photos, setPhotos] = useState<any[]>([]);
    const [workshops, setWorkshops] = useState<any[]>([]);
    const [artists, setArtists] = useState<any[]>([]);
    const [messages, setMessages] = useState<any[]>([]);

    // Load initial data
    const loadData = () => {
        const savedPhotos = localStorage.getItem("wcg_photos");
        const savedWorkshops = localStorage.getItem("wcg_workshops");
        const savedArtists = localStorage.getItem("wcg_artists");
        const savedMessages = localStorage.getItem("wcg_messages");

        if (savedPhotos) setPhotos(JSON.parse(savedPhotos));
        else setPhotos([
            { id: 1, title: "Hand-Carved Buddha Head", category: "Sculpture", image: "/images/artwork1.png" },
            { id: 2, title: "Traditional Aakhi Jhyal", category: "Architecture", image: "/images/artwork2.png" },
        ]);

        if (savedWorkshops) setWorkshops(JSON.parse(savedWorkshops));
        else setWorkshops([
            { id: 1, title: "Advanced Wood Carving", date: "Jan 15, 2026", duration: "3 Days", seats: 12, price: "$150" },
            { id: 2, title: "Traditional Sculpting Workshop", date: "Feb 02, 2026", duration: "5 Days", seats: 8, price: "$250" },
        ]);

        if (savedArtists) setArtists(JSON.parse(savedArtists));
        else setArtists([
            { id: 1, name: "Sapta Raj Bajracharya", specialty: "Master Wood Carver", joined: "2011", artworks: 45 },
            { id: 2, name: "Laxmi Bajracharya", specialty: "Traditional Sculptor", joined: "2015", artworks: 22 },
        ]);

        if (savedMessages) setMessages(JSON.parse(savedMessages));
        else setMessages([
            { id: 1, from: "John Doe", subject: "Inquiry about Buddha Head", date: "2 Hours ago", status: "unread", content: "I am interested in purchasing the Hand-Carved Buddha Head. Is it still available?" },
            { id: 2, from: "Emma Wilson", subject: "Workshop Registration", date: "Yesterday", status: "read", content: "Could you provide more details about the Advanced Wood Carving workshop?" },
        ]);

        setIsLoaded(true);
    };

    useEffect(() => {
        loadData();

        // Listen for changes from other tabs (like when a user submits a contact form)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "wcg_messages" || e.key === "wcg_photos" || e.key === "wcg_workshops") {
                loadData();
            }
        };

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    // Save data when it changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("wcg_photos", JSON.stringify(photos));
            localStorage.setItem("wcg_workshops", JSON.stringify(workshops));
            localStorage.setItem("wcg_artists", JSON.stringify(artists));
            localStorage.setItem("wcg_messages", JSON.stringify(messages));
        }
    }, [photos, workshops, artists, messages, isLoaded]);

    const tabs = [
        { id: "overview", label: "Dashboard", icon: LayoutDashboard },
        { id: "gallery", label: "Gallery", icon: ImageIcon },
        { id: "workshops", label: "Workshops", icon: Calendar },
        { id: "artists", label: "Artists", icon: Users },
        { id: "messages", label: "Messages", icon: Mail },
        { id: "settings", label: "Settings", icon: Settings },
    ];

    const handleDeletePhoto = (id: number) => {
        setPhotos(photos.filter(p => p.id !== id));
    };

    const handleAddPhoto = () => {
        const title = prompt("Enter Artwork Title:");
        if (!title) return;
        const category = prompt("Enter Category (Sculpture/Architecture/Painting):", "Sculpture");
        const newId = photos.length > 0 ? Math.max(...photos.map(p => p.id)) + 1 : 1;
        setPhotos([...photos, { id: newId, title, category, image: "/images/hero.png" }]);
    };

    const renderOverview = () => (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Total Artworks", value: photos.length, icon: ImageIcon, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Active Workshops", value: workshops.length, icon: Calendar, color: "text-amber-600", bg: "bg-amber-50" },
                    { label: "New Messages", value: messages.filter(m => m.status === "unread").length, icon: Mail, color: "text-green-600", bg: "bg-green-50" },
                    { label: "Site Visitors", value: "1,284", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 border border-stone-200 shadow-sm rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Live</span>
                        </div>
                        <h3 className="text-3xl font-serif text-charcoal">{stat.value}</h3>
                        <p className="text-stone-500 text-xs mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-6">
                    <h3 className="font-serif text-xl border-b border-stone-100 pb-4 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {[
                            { text: `New artwork '${photos[0]?.title || "Item"}' added`, time: "10 mins ago", icon: Plus },
                            { text: "Workshop 'Traditional Sculpting' is full", time: "1 hour ago", icon: CheckCircle },
                            { text: `Message received from ${messages[0]?.from || "Visitor"}`, time: "2 hours ago", icon: Mail },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-4 text-sm">
                                <item.icon size={16} className="text-stone-400 mt-0.5" />
                                <div>
                                    <p className="text-charcoal font-medium">{item.text}</p>
                                    <p className="text-stone-400 text-[10px] mt-0.5">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white border border-stone-200 shadow-sm rounded-lg p-6">
                    <h3 className="font-serif text-xl border-b border-stone-100 pb-4 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={handleAddPhoto}
                            className="flex flex-col items-center justify-center p-4 border border-stone-100 rounded-lg hover:bg-stone-50 transition-colors gap-2 group"
                        >
                            <Plus size={20} className="text-wood-primary group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600">Add Artwork</span>
                        </button>
                        <button
                            onClick={() => setActiveTab("workshops")}
                            className="flex flex-col items-center justify-center p-4 border border-stone-100 rounded-lg hover:bg-stone-50 transition-colors gap-2 group"
                        >
                            <Calendar size={20} className="text-wood-primary group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600">New Workshop</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderGallery = () => (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-serif text-charcoal">Gallery Manager</h2>
                    <p className="text-stone-400 text-xs mt-1">Upload and organize your exhibition items</p>
                </div>
                <button
                    onClick={handleAddPhoto}
                    className="bg-wood-primary text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-wood-secondary transition-colors"
                >
                    <Plus size={16} /> Add New Artwork
                </button>
            </header>

            <div className="bg-white border border-stone-200 shadow-sm rounded-lg overflow-hidden">
                <div className="p-4 border-b border-stone-100 flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                        <input type="text" placeholder="Search gallery..." className="w-full pl-10 pr-4 py-2 text-sm bg-stone-50 border-none focus:ring-1 focus:ring-wood-primary/20 outline-none rounded-md" />
                    </div>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-stone-50/50 text-stone-400 text-[10px] uppercase tracking-widest font-bold">
                        <tr>
                            <th className="px-6 py-4">Item</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {photos.map((photo) => (
                            <tr key={photo.id} className="hover:bg-stone-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-stone-100 rounded overflow-hidden">
                                            <img src={photo.image} alt="" className="w-full h-full object-cover grayscale" />
                                        </div>
                                        <span className="text-sm font-medium text-charcoal">{photo.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs text-stone-500">{photo.category}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded uppercase">Published</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-stone-400 hover:text-wood-primary hover:bg-stone-100 rounded transition-colors">
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDeletePhoto(photo.id)}
                                            className="p-2 text-stone-400 hover:text-red-600 hover:bg-stone-100 rounded transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderWorkshops = () => (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-serif text-charcoal">Workshop Control</h2>
                    <p className="text-stone-400 text-xs mt-1">Schedule and manage your training sessions</p>
                </div>
                <button
                    onClick={() => {
                        const title = prompt("Workshop Title:");
                        if (!title) return;
                        setWorkshops([...workshops, { id: workshops.length + 1, title, date: "TBD", duration: "1 Day", seats: 10, price: "$100" }]);
                    }}
                    className="bg-wood-primary text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-wood-secondary transition-colors"
                >
                    <Plus size={16} /> New Workshop
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {workshops.map((w) => (
                    <div key={w.id} className="bg-white border border-stone-200 p-6 rounded-lg shadow-sm hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-serif text-charcoal group-hover:text-wood-primary transition-colors">{w.title}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <Calendar size={14} className="text-stone-400" />
                                    <span className="text-xs text-stone-500">{w.date}</span>
                                    <span className="text-stone-300">•</span>
                                    <Clock size={14} className="text-stone-400" />
                                    <span className="text-xs text-stone-500">{w.duration}</span>
                                </div>
                            </div>
                            <span className="text-lg font-bold text-wood-primary font-italiana">{w.price}</span>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-stone-50">
                            <div className="flex items-center gap-2">
                                <Users size={16} className="text-stone-400" />
                                <span className="text-xs text-stone-500">{w.seats} seats remaining</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 text-stone-400 hover:text-wood-primary transition-colors"><Edit size={16} /></button>
                                <button
                                    onClick={() => setWorkshops(workshops.filter(ws => ws.id !== w.id))}
                                    className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                                ><Trash2 size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderArtists = () => (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-serif text-charcoal">Artisans & Staff</h2>
                    <p className="text-stone-400 text-xs mt-1">Manage profiles for the gallery's master craftsmen</p>
                </div>
                <button className="bg-wood-primary text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-wood-secondary transition-colors">
                    <Plus size={16} /> Add Artisan
                </button>
            </header>

            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-stone-50/50 text-stone-400 text-[10px] uppercase tracking-widest font-bold">
                        <tr>
                            <th className="px-6 py-4">Artisan</th>
                            <th className="px-6 py-4">Specialty</th>
                            <th className="px-6 py-4">Joined</th>
                            <th className="px-6 py-4">Works</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {artists.map((artist) => (
                            <tr key={artist.id} className="hover:bg-stone-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-wood-primary">
                                            {artist.name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium text-charcoal">{artist.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-stone-500">{artist.specialty}</td>
                                <td className="px-6 py-4 text-xs text-stone-500">{artist.joined}</td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-bold text-wood-primary bg-wood-primary/5 px-2 py-1 rounded">{artist.artworks} items</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-stone-400 hover:text-wood-primary"><Edit size={16} /></button>
                                        <button
                                            onClick={() => setArtists(artists.filter(a => a.id !== artist.id))}
                                            className="p-2 text-stone-400 hover:text-red-600"
                                        ><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderMessages = () => (
        <div className="space-y-8 animate-in fade-in duration-500 h-full flex flex-col">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-serif text-charcoal">Communications</h2>
                    <p className="text-stone-400 text-xs mt-1">Manage inquiries and visitor feedback</p>
                </div>
            </header>

            <div className="bg-white border border-stone-200 rounded-lg shadow-sm flex-1 overflow-hidden flex flex-col lg:flex-row min-h-[600px]">
                <div className="w-full lg:w-80 border-r border-stone-100 overflow-y-auto bg-stone-50/20">
                    {messages.length === 0 ? (
                        <div className="p-10 text-center text-stone-400 text-xs italic">No messages found</div>
                    ) : (
                        messages.map((m) => (
                            <button
                                key={m.id}
                                onClick={() => {
                                    setSelectedMessageId(m.id);
                                    const newMessages = messages.map(msg => msg.id === m.id ? { ...msg, status: "read" } : msg);
                                    setMessages(newMessages);
                                }}
                                className={`w-full p-6 text-left border-b border-stone-50 hover:bg-stone-50 transition-all relative ${m.status === "unread" ? "bg-white" : "bg-transparent"} ${selectedMessageId === m.id ? "bg-stone-100 ring-1 ring-inset ring-stone-200" : ""}`}
                            >
                                {m.status === "unread" && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-wood-primary rounded-full"></div>}
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-sm font-bold ${m.status === "unread" ? "text-wood-primary" : "text-charcoal"}`}>{m.from}</span>
                                    <span className="text-[10px] text-stone-400">{m.date}</span>
                                </div>
                                <p className="text-xs text-stone-600 truncate font-semibold">{m.subject}</p>
                                <p className="text-[10px] text-stone-400 truncate mt-1">{m.content}</p>
                            </button>
                        ))
                    )}
                </div>
                <div className="flex-1 bg-white p-12 overflow-y-auto">
                    {selectedMessageId ? (
                        <div className="max-w-2xl">
                            {messages.filter(m => m.id === selectedMessageId).map(m => (
                                <div key={m.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <div className="flex justify-between items-start mb-12 pb-8 border-b border-stone-100">
                                        <div>
                                            <h3 className="text-2xl font-serif text-charcoal mb-2">{m.from}</h3>
                                            <p className="text-sm text-wood-primary font-medium">{m.email || "No email provided"}</p>
                                        </div>
                                        <span className="text-xs text-stone-400 font-bold uppercase tracking-widest bg-stone-50 px-3 py-1 rounded">{m.date}</span>
                                    </div>
                                    <div className="mb-10">
                                        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-4">Subject</p>
                                        <h4 className="text-lg font-serif italic text-charcoal">{m.subject}</h4>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-6">Message Content</p>
                                        <p className="text-stone-600 leading-relaxed whitespace-pre-wrap italic font-medium text-lg">
                                            "{m.content}"
                                        </p>
                                    </div>
                                    <div className="mt-16 pt-8 border-t border-stone-50 flex gap-4">
                                        <button className="bg-wood-primary text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-wood-secondary transition-all">Reply via Email</button>
                                        <button
                                            onClick={() => {
                                                if (confirm("Delete this message?")) {
                                                    setMessages(messages.filter(msg => msg.id !== m.id));
                                                    setSelectedMessageId(null);
                                                }
                                            }}
                                            className="border border-stone-200 text-stone-400 px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
                                        >
                                            Delete Inquiry
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col justify-center items-center text-center">
                            <div className="w-16 h-16 bg-stone-50 border border-stone-100 rounded-full flex items-center justify-center mb-6">
                                <Mail size={24} className="text-stone-300" />
                            </div>
                            <h3 className="text-lg font-serif text-stone-400 italic">Select an inquiry to read the full content</h3>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    if (!isLoaded) return <div className="h-screen w-full flex items-center justify-center bg-[#f8f6f2] font-serif text-wood-primary italic text-xl">Initializing Control Panel...</div>;

    return (
        <main className="min-h-screen bg-[#f8f6f2] font-sans">
            <div className="flex h-screen overflow-hidden">
                {/* Fixed Control Panel Sidebar */}
                <aside className="w-72 bg-white border-r border-stone-200 flex flex-col z-20">
                    <div className="p-8 border-b border-stone-100">
                        <h1 className="font-italiana text-2xl text-wood-primary tracking-tight">Control Panel</h1>
                        <p className="text-[9px] uppercase tracking-[0.3em] text-stone-400 mt-1">Wood Craft Gallery</p>
                    </div>

                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto uppercase text-[10px] font-bold tracking-[0.1em]">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as Section)}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all duration-300 relative group ${activeTab === tab.id
                                    ? "bg-wood-primary text-white shadow-lg shadow-wood-primary/20"
                                    : "text-stone-500 hover:bg-stone-50 hover:text-charcoal"
                                    }`}
                            >
                                <tab.icon size={18} className={`${activeTab === tab.id ? "text-white" : "text-stone-400 group-hover:text-wood-primary"} transition-colors`} />
                                <span>{tab.label}</span>
                                {activeTab === tab.id && (
                                    <motion.div layoutId="activeTab" className="absolute right-2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                )}
                            </button>
                        ))}
                    </nav>

                    <div className="p-6 border-t border-stone-100">
                        <div className="bg-stone-50 rounded-xl p-4 flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-wood-primary flex items-center justify-center text-white font-serif tracking-widest text-xs">
                                AD
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-bold text-charcoal truncate">Admin User</p>
                                <p className="text-[9px] text-stone-400 truncate">System Administrator</p>
                            </div>
                            <button className="text-stone-400 hover:text-red-500 transition-colors">
                                <LogOut size={16} />
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                    <header className="bg-white border-b border-stone-200 h-20 flex items-center justify-between px-10 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-stone-50 rounded-md border border-stone-100">
                                <Globe size={18} className="text-wood-primary" />
                            </div>
                            <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Live: woodcraftgallery.com</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 bg-stone-50 px-3 py-1.5 rounded-full border border-stone-100">
                                <span className="text-[10px] font-bold text-charcoal uppercase">Cloud Sync</span>
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto p-10 bg-[#f8f6f2]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="max-w-6xl mx-auto"
                            >
                                {activeTab === "overview" && renderOverview()}
                                {activeTab === "gallery" && renderGallery()}
                                {activeTab === "workshops" && renderWorkshops()}
                                {activeTab === "artists" && renderArtists()}
                                {activeTab === "messages" && renderMessages()}
                                {activeTab === "settings" && (
                                    <div className="bg-white p-12 text-center rounded-lg border border-stone-100">
                                        <Save size={48} className="mx-auto text-stone-300 mb-6" />
                                        <h2 className="font-serif text-3xl mb-4">All Changes Persisted</h2>
                                        <p className="text-stone-400 text-sm max-w-md mx-auto mb-8">Your control panel data is now automatically synced to local storage. Any artwork you add or workshops you delete will be remembered.</p>
                                        <button
                                            onClick={() => {
                                                if (confirm("Wipe all data and reset to defaults?")) {
                                                    localStorage.clear();
                                                    window.location.reload();
                                                }
                                            }}
                                            className="text-[10px] font-bold uppercase tracking-widest text-red-500 border border-red-200 px-6 py-2 hover:bg-red-50 transition-all"
                                        >
                                            Reset All Data
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </main>
    );
}
