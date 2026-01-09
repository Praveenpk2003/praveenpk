import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ExperienceSection = styled.section`
  padding: 4rem 0;
  background-color: ${props => props.theme.background};
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.primary};
  margin-bottom: 2rem;
  text-align: center;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 0;

  &::after {
    content: '';
    position: absolute;
    width: 2px;
    background-color: ${props => props.theme.accent};
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -1px;
  }
`;

const TimelineItem = styled(motion.div)`
  padding: 10px 40px;
  position: relative;
  width: 50%;
  left: ${props => props.align === 'left' ? '0' : '50%'};
  margin-bottom: 2rem;

  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    right: ${props => props.align === 'left' ? '-10px' : 'auto'};
    left: ${props => props.align === 'left' ? 'auto' : '-10px'};
    background-color: ${props => props.theme.accent};
    border: 2px solid ${props => props.theme.surface};
    border-radius: 50%;
    top: 15px;
    z-index: 1;
  }
`;

const TimelineContent = styled.div`
  padding: 20px;
  background-color: ${props => props.theme.surface};
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const JobTitle = styled.h3`
  color: ${props => props.theme.accent};
  margin-bottom: 0.5rem;
`;

const Company = styled.h4`
  color: ${props => props.theme.primary};
  margin-bottom: 0.5rem;
`;

const Date = styled.p`
  color: ${props => props.theme.secondary};
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  color: ${props => props.theme.text};
  line-height: 1.6;
`;

const Experience = () => {
  const { t } = useTranslation();
  const experiences = [
    {
      title: 'Full Stack Developer Intern',
      company: 'Virtusa',
      date: 'August 2025 - June 2036',
      description: 'Led development of multiple full-stack applications using React and Springboot. Implemented microservices architecture and improved system performance by 40%.',
      align: 'left'
    },
    {
      title: 'Front-end Developer',
      company: 'Vectra Technosoft Pvt Ltd',
      date: 'Jan 2025 - Feb 2025',
      description: 'Developed and maintained web applications using modern JavaScript frameworks. Collaborated with design team to implement responsive UI/UX solutions.',
      align: 'right'
    },
    {
      title: 'Linux System Administrator',
      company: 'Advantage Pro',
      date: 'Feb 2024 - Jun 2024',
      description: 'Managed Linux-based systems, including installation, configuration, and troubleshooting of servers and user environments.',
      align: 'left'
    }
  ];

  return (
    <ExperienceSection id="experience">
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Work Experience
      </SectionTitle>
      <Timeline>
        {experiences.map((exp, index) => (
          <TimelineItem
            key={index}
            align={exp.align}
            initial={{ opacity: 0, x: exp.align === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <TimelineContent>
              <JobTitle>{exp.title}</JobTitle>
              <Company>{exp.company}</Company>
              <Date>{exp.date}</Date>
              <Description>{exp.description}</Description>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </ExperienceSection>
  );
};

export default Experience; 