import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.interests": "Interests",
      "nav.hobbies": "Hobbies",
      "nav.language": "Language",
      "nav.theme": "Theme",
      "hero.title": "Praveen Kumar",
      "hero.subtitle": "Full Stack Developer",
      "about.title": "About Me",
      "about.description": "I am a passionate full-stack developer with expertise in modern web technologies...",
      "experience.title": "Experience",
      "education.title": "Education",
      "interests.title": "Interests",
      "hobbies.title": "Hobbies"
    }
  },
  es: {
    translation: {
      "nav.home": "Inicio",
      "nav.about": "Sobre Mí",
      "nav.experience": "Experiencia",
      "nav.education": "Educación",
      "nav.interests": "Intereses",
      "nav.hobbies": "Pasatiempos",
      "nav.language": "Idioma",
      "nav.theme": "Tema",
      "hero.title": "Praveen Kumar",
      "hero.subtitle": "Desarrollador Full Stack",
      "about.title": "Sobre Mí",
      "about.description": "Soy un desarrollador full-stack apasionado con experiencia en tecnologías web modernas...",
      "experience.title": "Experiencia",
      "education.title": "Educación",
      "interests.title": "Intereses",
      "hobbies.title": "Pasatiempos"
    }
  },
  ta: {
    translation: {
      "nav.home": "முகப்பு",
      "nav.about": "என்னை பற்றி",
      "nav.experience": "அனுபவம்",
      "nav.education": "கல்வி",
      "nav.interests": "ஆர்வங்கள்",
      "nav.hobbies": "விருப்பங்கள்",
      "nav.language": "மொழி",
      "nav.theme": "தீம்",
      "hero.title": "பிரவீன் குமார்",
      "hero.subtitle": "முழு அடுக்கு மெம்பர்",
      "about.title": "என்னை பற்றி",
      "about.description": "நான் நவீன வலை தொழில்நுட்பங்களில் நிபுணத்துவம் கொண்ட ஆர்வமுள்ள முழு அடுக்கு மெம்பர்...",
      "experience.title": "அனுபவம்",
      "education.title": "கல்வி",
      "interests.title": "ஆர்வங்கள்",
      "hobbies.title": "விருப்பங்கள்"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n; 