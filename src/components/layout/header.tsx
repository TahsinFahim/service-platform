import Image from "next/image";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
    return (
        <header className=" bg-white shadow-sm">
            <div className="max-w-5xl mx-auto flex items-center justify-between py-4 px-6">
                <div className="flex items-center space-x-2">
                   

                    <Image
                        src="/assets/WebsiteLogo.svg"
                        alt="sheba"
                        width={120}    
                        height={48}     
                        className="w-auto h-12"
                    />

                </div>

                {/* Navigation & Actions */}
                <div className="flex items-center space-x-6">
                    {/* Pay Button */}
                    <button className="border border-pink-500 text-pink-600 font-semibold px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition">
                        Sheba Pay
                    </button>

                    {/* Menu Links */}
                    <a
                        href="#"
                        className="text-gray-900 font-semibold hover:text-pink-500 transition"
                    >
                        All Services
                    </a>
                    <a
                        href="#"
                        className="text-gray-900 font-semibold hover:text-pink-500 transition"
                    >
                        Login
                    </a>

                    {/* Cart Icon */}
                    <FaShoppingCart className="text-xl cursor-pointer hover:text-pink-500 transition" />
                </div>
            </div>
        </header>
    );
}
