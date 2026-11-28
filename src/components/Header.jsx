import { useLocation } from 'react-router-dom';
import Navbar from "./Navbar";

const PAGE_HEADINGS = {
    '/': {
        title: 'Instrument Explorer',
        subtitle: 'Find the Instrument That Best Fits You!'
    },
    '/instrument-finder': {
        title: 'Instrument Index',
        subtitle: 'What type of instrument would you like to play?'
    },
    '/buying-guide': {
        title: 'Instrument Buying Guide',
        subtitle: 'Some tips and tricks for purchasing your first instrument!'
    },
    '/contact': {
        title: 'Contact Us!',
        subtitle: 'Want to know more? Fill out the form below!'
    },
    '/credits': {
        title: 'Credits',
        subtitle: 'Image Sources and Attributions'
    }
};

function Header({ instrumentHeading }) {
    const location = useLocation();
    const currentPage = 
        location.pathname === '/instrument-finder' && instrumentHeading
         ? instrumentHeading
         : PAGE_HEADINGS[location.pathname] || PAGE_HEADINGS['/'];

    return(
        <header>
            <img 
                className='header-image' 
                src={`${import.meta.env.BASE_URL}img/noun_instrument_3327416.svg`}
                alt="Instrument Explorer logo"
            />
            <h1>{currentPage.title}</h1>
            <h2 className={currentPage.isPronunciation ? 'pronunciation' : ''}>
                {currentPage.subtitle}
            </h2>
            <Navbar />
        </header>
    );
}

export default Header;