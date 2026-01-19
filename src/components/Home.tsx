const Home = () => {
    return <div className="font-serif text-gray-800">
        <div className="bg-emerald-800 py-2 text-center">
            <h1 className="text-white text-sm">Free Shipping + 30-Day Guarantee</h1>
        </div>
        <header className="border-b">
            <div className="mx-auto flex max-w-7xl justify-between px-6 py-4 items-center">
                <h1 className="font-bold text-2xl">The Sill</h1>
                <nav className="hidden text-sm md:flex gap-6 font-medium">
                    <a href="" className="">Deals</a>
                    <a href="" className="">Plants</a>
                    <a href="" className="">Planters</a>
                    <a href="" className="">Plant Care</a>
                    <a href="" className="">Gift Ideas</a>
                    <a href="" className="">Home & Decor</a>
                    <a href="" className="">Stores</a>
                </nav>
                <div className="gap-4 flex text-sm">
                    <span>
                        Sign In
                    </span>
                    <span>
                        Cart (0)
                    </span>
                </div>
            </div>
        </header>
        <section className="bg-[#eef7f5]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
                <div className="flex flex-col justify-center px-8 py-16">
                    <h1 className="text-5xl md:text-6xl font-light leading-tight mb-6">
                        January Is For
                        Getting Cozy.
                    </h1>
                    <p className="mb-6 text-gray-600">
                        Fill your home with plants.
                    </p>
                    <div className="flex gap-4">
                        <a href="" className="bg-emerald-700 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-emerald-800 transition">Live Plants</a>
                        <a href="" className="border border-emerald-700 text-emerald-700 px-6 py-3 rounded-md text-sm font-medium hover:bg-emerald-50 transition">New Arrivals →</a>
                    </div>
                </div>
                <div className="relative">
                    <img src="https://bonito.in/wp-content/uploads/2022/02/In-Accordance-with-the-TV-1.jpg" alt="Living room plants" className="w-full h-full object-cover" />
                </div>
            </div>
        </section>
    </div>
};

export default Home;
