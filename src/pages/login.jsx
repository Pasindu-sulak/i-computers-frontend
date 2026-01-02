export default function LoginPage() {
 return (
    //login and singup page
    <div className=" w-full h-full border-4 border-slate-50 flex justify-center items-center" >

        <div className="w-[400px] h-[500px] bg-white shadow-lg rounded-lg p-8">

            <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

            <form className="flex flex-col">

                <label className="mb-2 font-semibold">Email</label>

                <input type="email" className="mb-4 p-2 border border-gray-300 rounded" />

                <label className="mb-2 font-semibold">Password</label>

                <input type="password" className="mb-4 p-2 border border-gray-300 rounded" />

                <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Login</button>

            </form>
            
        </div>

    </div>
)
}