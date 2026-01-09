import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const AboutSection = styled.section`
  padding: 4rem 0;
  background-color: ${props => props.theme.background};
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.primary};
  margin-bottom: 2rem;
  text-align: center;
`;

const AboutCard = styled(motion.div)`
  background-color: ${props => props.theme.surface};
  border-radius: 10px;
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const AboutText = styled.p`
  color: ${props => props.theme.text};
  line-height: 1.8;
  margin-bottom: 2rem;
  font-size: 1.1rem;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

const SkillItem = styled(motion.div)`
  background-color: ${props => props.theme.accent};
  color: ${props => props.theme.surface};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const About = () => {
  const { t } = useTranslation();
  const skills = ['React JS', 'JavaScript', 'Linux', 'Java', 'SQL', 'Git','HTML','CSS'];

  return (
    <AboutSection id="about">
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </SectionTitle>
      <AboutCard
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <AboutText>
          I am a passionate full-stack developer with a strong foundation in web development
          and a keen interest in emerging technologies. With several years of experience
          in building scalable applications, I specialize in creating efficient and
          user-friendly solutions that solve real-world problems.
        </AboutText>
        <AboutText>
          My journey in software development began with a curiosity about how things work
          on the internet. This curiosity led me to pursue a career in technology, where
          I've had the opportunity to work on various projects ranging from small business
          websites to complex enterprise applications.
        </AboutText>
        <AboutText>
          I believe in continuous learning and staying up-to-date with the latest
          technologies and best practices in the industry. When I'm not coding, you can
          find me exploring new technologies, contributing to open-source projects, or
          sharing my knowledge through technical blog posts.
        </AboutText>
        <SkillsContainer>
          {skills.map((skill, index) => (
            <SkillItem
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              {skill}
            </SkillItem>
          ))}
        </SkillsContainer>
      </AboutCard>
    </AboutSection>
  );
};

export default About; 