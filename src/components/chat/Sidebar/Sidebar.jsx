import style from "@/components/chat/Sidebar/Sidebar.module.scss"
import { Link, useNavigate } from "react-router-dom";
import { ChatList } from "@/components/chat/Sidebar/components/ChatList";
import LogoImg from "@/assets/images/MainLogo.svg"
import SidebarUser from "./components/SidebarUser";
export default function Sidebar() {
    const navigate = useNavigate()

    return (
        <div
            className={style.Sidebar}
        >
            <div className="w-full flex items-center justify-center pt-4 pl-11">
                <Link to={'/'}>
                    <img src={LogoImg} alt="Логотип" className="" />
                </Link>
            </div>

            <div className="w-full flex justify-center pt-15">
                <button
                    className="w-full flex justify-center text-white font-bold text-[20px]"
                    onClick={() => navigate('/')}
                >
                    Новый чат
                </button>
            </div>

            <div
                id="separator"
                className="w-full min-h-0.5 h-0.5 bg-linear-to-r from-white/0 via-white to-white/0"
            ></div>

            <ChatList />

            <div
                id="separator"
                className="w-full min-h-0.5 h-0.5 bg-linear-to-r from-white/0 via-white to-white/0"
            ></div>

            <SidebarUser />
        </div>
    )
}