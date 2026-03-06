import { Link } from "react-router-dom";
import styled from "styled-components";

const NavWrap = styled.nav`
    width: 28%;
    background-color: floralwhite;
    padding: 14px;

    @media screen and (max-width: 1000px){
        width: 100%;
    }
`;

const NavList = styled.ul`
    list-style: none;
    padding-left: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @media screen and (max-width: 1000px){
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
    }
`;

const NavItem = styled.li`
    padding: 10px 12px;
    border: 2px solid rgba(255,255,255,0.25);
    border-radius: 10px;
    text-align: center;
`;

const NavLink = styled(Link)`
    color: lightpink;
    text-decoration: none;
    font-weight: 700;
    letter-spacing: 0.2px;
    
`;

export default function Nav(){
    return(
        <NavWrap>
            <NavList>
                <NavItem><NavLink to="/">Home</NavLink></NavItem>
                <NavItem><NavLink to="/education">Education</NavLink></NavItem>
                <NavItem><NavLink to="/experience">Experience</NavLink></NavItem>
                <NavItem><NavLink to="/projects">Projects</NavLink></NavItem>
                <NavItem><NavLink to="/hobbies">Hobbies</NavLink></NavItem>
                <NavItem><NavLink to="/contact">Contact</NavLink></NavItem>
            </NavList>
        </NavWrap>
    );
}
