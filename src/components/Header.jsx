import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.png'; // import your school logo

const HeaderWrap = styled.header`
  position: fixed; top: 0; left: 0; width: 100%; z-index: 100;
  background: rgba(24,25,38,0.95);
  box-shadow: 0 4px 20px #0006;
  transition: background 0.3s;
`;

const Nav = styled.nav`
  max-width: 1300px; margin: 0 auto; padding: 0.7rem 2rem;
  display: flex; align-items: center; justify-content: space-between;
`;

const Logo = styled(Link)`
  display: flex; align-items: center; gap: 1rem;
  img {
    height: 48px;
    width: auto;
    border-radius: 8px;
    background: #fff;
    padding: 4px;
  }
  span {
    font-size: 1.5rem;
    font-weight: 700;
    color: #00A0E3;
    letter-spacing: 1px;
    font-family: 'Segoe UI', Arial, sans-serif;
  }
`;

const NavLinks = styled.div`
  display: flex; gap: 2.5rem;
`;

const NavLink = styled(Link)`
  position: relative; font-weight: 500; font-size: 1.12rem;
  padding: 0.5rem 0;
  color: ${p => p.$active ? p.theme.colors.primary : p.theme.colors.text};
  transition: color 0.2s;

  &:after {
    content: '';
    display: block;
    height: 3px; width: 100%;
    background: ${p => p.theme.colors.primary};
    opacity: ${p => p.$active ? 1 : 0};
    transform: scaleX(${p => p.$active ? 1 : 0});
    transition: all 0.3s;
    border-radius: 2px;
  }

  &:hover {
    color: ${p => p.theme.colors.secondary};
    &:after { opacity: 1; transform: scaleX(1); }
  }
`;

export default function Header() {
  const loc = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <HeaderWrap>
      <Nav>
        <Logo to="/">
          <img src={logo} alt="School Logo" />
          <span>Teachers' Day</span>
        </Logo>
        <NavLinks>
          <NavLink to="/" $active={loc.pathname === "/"}>Home</NavLink>
          <NavLink to="/videos" $active={loc.pathname === "/videos"}>Videos</NavLink>
          <NavLink to="/members" $active={loc.pathname === "/members"}>Members</NavLink>
        </NavLinks>
      </Nav>
    </HeaderWrap>
  );
}