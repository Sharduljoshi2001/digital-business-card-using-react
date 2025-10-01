import '../styles/Header.css'
import headerImg from '../assets/images/header-img.png'

export default function Header(){
    return(
        <>
            <header className="header-section">
                <img src={headerImg} alt="my-image"/>
            </header>
        </>
    )
}
