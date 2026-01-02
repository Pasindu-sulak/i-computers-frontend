export default function LoginPage() {
 return (
    <div className=" w-full h-full bg-[url('/logo.png')] bg-cover bg-center no-repeat">

        <div className="w-full h-full backdrop-blur-sm flex justify-center items-center">

            <div className="w-[450px] h-[600px] backdrop-blur-md shadow-2xl rounded-2xl border-2 border-primary flex flex-col items-center justify-center">

                <input type="email" placeholder="Email" className="w-[80%] h-12 m-5 p-3 rounded-b-lg border border-secondary outline-none"/>

                <input type="password" placeholder="Password" className="w-[80%] h-12 m-5 p-3 rounded-b-lg border border-secondary outline-none"/>

                
                <button className="w-[80%] h-12 m-5 p-3 block rounded-lg bg-accent text-white text-lg font-semibold hover:bg-accent/90 transition">Login</button>

            </div>

        </div>
        
    </div>
)
}