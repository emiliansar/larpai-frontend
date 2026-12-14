import style from "../NewChat.module.scss"
import titleImg from "@/assets/images/GreetingLogo.svg"

export default function() {
    return (
        <div id="container" className={style.Greeting}>
            <div id="title">
                <img src={titleImg} alt="Greeting Title" />
            </div>
            <p id="desc">
                Начинайте, как будете готовы.
            </p>
        </div>
    )
}