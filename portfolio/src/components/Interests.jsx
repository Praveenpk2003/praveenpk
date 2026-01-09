import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaCode, FaRobot, FaCloud, FaMobileAlt, FaShieldAlt, FaDatabase } from 'react-icons/fa';

const InterestsSection = styled.section`
  padding: 4rem 0;
  background-color: ${props => props.theme.background};
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.primary};
  margin-bottom: 2rem;
  text-align: center;
`;

const InterestsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const InterestCard = styled(motion.div)`
  background-color: ${props => props.theme.surface};
  border-radius: 10px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: ${props => props.theme.accent};
  margin-bottom: 1rem;
`;

const InterestTitle = styled.h3`
  color: ${props => props.theme.primary};
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const InterestDescription = styled.p`
  color: ${props => props.theme.text};
  line-height: 1.6;
`;

const Interests = () => {
  const { t } = useTranslation();
  const interests = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Passionate about creating responsive and user-friendly web applications using modern technologies and best practices.',
    },
    {
      icon: <FaRobot />,
      title: 'Artificial Intelligence',
      description: 'Fascinated by AI and machine learning applications, particularly in computer vision and natural language processing.',
    },
    {
      icon: <FaCloud />,
      title: 'Networking',
      description: 'Basic Configuration and Connection like LAN/WAN',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Linux Administration',
      description: 'Managed Linux-based systems, including installation, configuration, and troubleshooting of servers and user environments.',
    },
    {
      icon: <FaDatabase />,
      title: 'Database Design RDBMS',
      description: 'Skilled in designing and optimizing database schemas for scalable applications.',
    }
  ];

  return (
    <InterestsSection id="interests">
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Professional Interests
      </SectionTitle>
      <InterestsGrid>
        {interests.map((interest, index) => (
          <InterestCard
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <IconWrapper>{interest.icon}</IconWrapper>
            <InterestTitle>{interest.title}</InterestTitle>
            <InterestDescription>{interest.description}</InterestDescription>
          </InterestCard>
        ))}
      </InterestsGrid>
    </InterestsSection>
  );
};

export default Interests; 