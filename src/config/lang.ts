import { createLangProvider } from 'alambre';
import { Storage } from '@utils';

const lang = {
  en: {
    hi: 'Hi there!',
    pages: {
      home: {
        title: 'Home',
      },
      configuration: {
        title: 'Configuration',
      },
      play: {
        title: 'Play',
      },
    },
    geo: {
      questions: {
        capitalFrom: 'From which country is the capital \'%s\'?',
        capitalOf: 'What is the capital of %s?',
      },
    },
  },
  es: {
    hi: 'Hola!',
    pages: {
      home: {
        title: 'Inicio',
      },
      configuration: {
        title: 'Configuración',
      },
      play: {
        title: 'Jugar',
      },
    },
    geo: {
      questions: {
        capitalFrom: '¿De qué país es capital \'%s\'?',
        capitalOf: '¿Cuál es la capital de %s?',
      },
    },
  },
};

export const {
  LangProvider,
  useLang,
} = createLangProvider(lang, Storage);
