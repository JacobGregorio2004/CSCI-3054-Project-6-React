import { NavLink } from 'react-router-dom';

function Navbar() {
    return(
        <nav aria-label="Main navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/instrument-finder">Explore Instruments</NavLink>
            <NavLink to="/buying-guide">Instrument Buying Guide</NavLink>
            <NavLink to="/contact">Contact Us!</NavLink>
        </nav>
    );
}

export default Navbar;