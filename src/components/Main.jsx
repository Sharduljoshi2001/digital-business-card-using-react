import '../styles/Main.css'
import Buttons from './subComponents/Buttons'
import Intro from './subComponents/Intro'
export default function Main(){
    return(
        <>
            <main className='main-section'>
                <h1 className='main-section-name'> Shardul Joshi </h1>
                <h4 className='main-section-designation'>Frontend Developer</h4>
                <h6 className='main-section-website'>Shardul.web</h6>
                <Buttons/>
                <Intro/>
            </main>
        </>
    )
}