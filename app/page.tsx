"use client";

import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("home");
  const [loggedIn, setLoggedIn] = useState(false);

  const [orders, setOrders] = useState<
    { service: string; price: number; status: string }[]
  >([]);

  const services = [
    { name: "AI Assistant", icon: "🤖", description: "AI powered assistance" },
    { name: "PDF Tools", icon: "📄", description: "Useful PDF tools" },
    { name: "Image Tools", icon: "🖼️", description: "Image utilities" },
    { name: "Text Tools", icon: "✍️", description: "Text editing tools" },
  ];

  function orderService(name: string) {
    setOrders([...orders, {
      service: name,
      price: 1,
      status: "Payment Pending"
    }]);
    setPage("history");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <header className="bg-slate-900 border-b border-slate-700 p-5 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-black text-yellow-400">
          ONE RUPEE WORLD
        </h1>

        <nav className="flex flex-wrap gap-3 text-sm">
          {["home", "services", "dashboard", "history", "admin"].map(item => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className="capitalize hover:text-yellow-400"
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      {page === "home" && (
        <section className="text-center py-24 px-5 bg-gradient-to-b from-indigo-950 to-slate-950">
          <p className="text-yellow-400 font-bold mb-4">
            SMALL PRICE. BIG POSSIBILITIES.
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Useful Digital Services
            <br />
            Starting at <span className="text-yellow-400">₹1</span>
          </h2>

          <p className="text-gray-300 mb-8">
            One rupee, one useful digital service.
          </p>

          <button
            onClick={() => setPage("services")}
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold"
          >
            Explore Services
          </button>
        </section>
      )}

      {page === "services" && (
        <section className="p-6 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-10">
            Available Digital Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(service => (
              <div key={service.name}
                className="bg-slate-800 border border-slate-700 p-7 rounded-2xl text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold">{service.name}</h3>
                <p className="text-gray-400 text-sm my-3">
                  {service.description}
                </p>
                <p className="text-yellow-400 font-bold text-xl mb-5">
                  ₹1 / use
                </p>
                <button
                  onClick={() => orderService(service.name)}
                  className="bg-yellow-400 text-black w-full py-3 rounded-xl font-bold"
                >
                  Select Service
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "dashboard" && (
        <section className="p-8 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">User Dashboard</h2>
          <div className="bg-slate-800 p-6 rounded-2xl">
            <p className="text-gray-400">Account Status</p>
            <h3 className="text-xl text-yellow-400 my-3">
              {loggedIn ? "Logged In" : "Demo Account"}
            </h3>
            <p>Total Orders: {orders.length}</p>
            <p>Total Order Value: ₹{orders.length}</p>
            <button
              onClick={() => setLoggedIn(!loggedIn)}
              className="mt-5 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold"
            >
              {loggedIn ? "Logout" : "Demo Login"}
            </button>
          </div>
        </section>
      )}

      {page === "history" && (
        <section className="p-8 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Payment History</h2>
          {orders.length === 0 ? (
            <p className="text-gray-400">No orders yet.</p>
          ) : (
            orders.map((order, index) => (
              <div key={index}
                className="bg-slate-800 p-5 rounded-xl mb-4 flex justify-between gap-3">
                <div>
                  <h3 className="font-bold">{order.service}</h3>
                  <p className="text-sm text-gray-400">{order.status}</p>
                </div>
                <p className="text-yellow-400 font-bold">₹{order.price}</p>
              </div>
            ))
          )}
        </section>
      )}

      {page === "admin" && (
        <section className="p-8 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Admin Panel</h2>
          <div className="bg-slate-800 p-6 rounded-2xl">
            <p>Total Orders: {orders.length}</p>
            <p>Total Order Value: ₹{orders.length}</p>
            <p className="text-yellow-400 mt-4">
              Demo Admin Dashboard
            </p>
          </div>
        </section>
      )}

      <footer className="border-t border-slate-800 text-center p-8 text-gray-400">
        <h3 className="text-yellow-400 font-bold mb-2">
          ONE RUPEE WORLD
        </h3>
        <p>Small Price. Big Possibilities.</p>
        <p className="text-sm mt-4">
          © 2026 ONE RUPEE WORLD
        </p>
      </footer>

    </main>
  );
}
