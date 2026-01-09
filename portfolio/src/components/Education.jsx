import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EducationSection = styled.section`
  padding: 4rem 0;
  background-color: ${props => props.theme.background};
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.primary};
  margin-bottom: 2rem;
  text-align: center;
`;

const EducationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const EducationCard = styled(motion.div)`
  background-color: ${props => props.theme.surface};
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const SchoolName = styled.h3`
  color: ${props => props.theme.accent};
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
`;

const Degree = styled.h4`
  color: ${props => props.theme.primary};
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
`;

const Date = styled.p`
  color: ${props => props.theme.secondary};
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  color: ${props => props.theme.text};
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const Education = () => {
  const { t } = useTranslation();
  const education = [
    {
      school: 'Sri Sairam Engineering College',
      degree: 'M.Tech CSE(Integrated)',
      date: '2021 - 2026',
      description: 'I learned web development through hands-on experience, working directly on real-world projects rather than just theory.',
    },
    {
      school: 'Sri Sakthi Vinayagar Matric Hr Sec School',
      degree: 'Science and Maths',
      date: '2021',
    }
  ];

  return (
    <EducationSection id="education">
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Education
      </SectionTitle>
      <EducationGrid>
        {education.map((edu, index) => (
          <EducationCard
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <SchoolName>{edu.school}</SchoolName>
            <Degree>{edu.degree}</Degree>
            <Date>{edu.date}</Date>
            <Description>{edu.description}</Description>
          </EducationCard>
        ))}
      </EducationGrid>
    </EducationSection>
  );
};

export default Education; 