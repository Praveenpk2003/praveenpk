import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaSun, FaMoon, FaGlobe } from 'react-icons/fa';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${({ theme }) => theme.background};
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled(motion.a)`
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  cursor: pointer;
  font-weight: 500;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const ThemeToggle = styled(motion.button)`
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const LanguageSelect = styled.select`
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.text};
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 1rem;
  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Navbar = ({ darkMode, toggleTheme }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <Nav>
      <NavLinks>
        <NavLink whileHover={{ scale: 1.1 }} href="#home">{t("nav.home")}</NavLink>
        <NavLink whileHover={{ scale: 1.1 }} href="#about">{t("nav.about")}</NavLink>
        <NavLink whileHover={{ scale: 1.1 }} href="#experience">{t("nav.experience")}</NavLink>
        <NavLink whileHover={{ scale: 1.1 }} href="#education">{t("nav.education")}</NavLink>
        <NavLink whileHover={{ scale: 1.1 }} href="#interests">{t("nav.interests")}</NavLink>
        <NavLink whileHover={{ scale: 1.1 }} href="#hobbies">{t("nav.hobbies")}</NavLink>
      </NavLinks>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <LanguageSelect
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="ta">தமிழ்</option>
        </LanguageSelect>
        <ThemeToggle
          whileHover={{ scale: 1.1 }}
          onClick={toggleTheme}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </ThemeToggle>
      </div>
    </Nav>
  );
};

export default Navbar; 