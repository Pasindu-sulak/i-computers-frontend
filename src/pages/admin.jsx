import { Link, Route, Routes } from "react-router-dom";

export default function Adminpage() {
    return (
        <div className=" w-full h-full border-4 border-slate-50 flex" >

            <div className="w-75 h-full bg-sky-800 flex flex-col">
                <Link to="/admin/">Orders</Link>
                <Link to="/admin/products">Products</Link>
                <Link to="/admin/users">Users</Link>
            </div>

            <div className="flex-1 h-full bg-amber-200">
                <Routes>
                    <Route path="/" element={<h1>orders</h1>} />
                    <Route path="products" element={<h1>products</h1>} />
                    <Route path="users" element={<h1>users</h1>} />
                </Routes>
            </div>

        </div>
    )
}