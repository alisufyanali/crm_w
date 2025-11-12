import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-chained-backend';
import LocalStorageBackend from 'i18next-localstorage-backend';
import HttpApi from 'i18next-http-backend';

const development = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';


i18n
	.use(Backend)
	.use(LanguageDetector)
	.use(initReactI18next)
	.init(
	{
		backend: {
			backends: [
				LocalStorageBackend,
				HttpApi
			],
			backendOptions: [
				{},
				{
					loadPath: development ? 'https://client.spotoptionstrading.com/api/lang/{{ lng }}' : '/api/lang/{{ lng }}',
				}
			],
		},
		fallbackLng: "en",
		debug: false,
		interpolation: {
			escapeValue: false
		}
	});

export default i18n;
