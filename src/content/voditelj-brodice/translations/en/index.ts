import areas from "@/content/voditelj-brodice/translations/en/areas";
import cardsOral from "@/content/voditelj-brodice/translations/en/cards-oral";
import cardsPractical from "@/content/voditelj-brodice/translations/en/cards-practical";
import cardsQa from "@/content/voditelj-brodice/translations/en/cards-qa";
import cardsRadio from "@/content/voditelj-brodice/translations/en/cards-radio";
import cardsTopics from "@/content/voditelj-brodice/translations/en/cards-topics";
import glossary from "@/content/voditelj-brodice/translations/en/glossary";
import introLesson from "@/content/voditelj-brodice/translations/en/intro-lesson";
import izbjegavanjeSudaraLessons from "@/content/voditelj-brodice/translations/en/izbjegavanje-sudara-lessons";
import izbjegavanjeSudaraQuestions from "@/content/voditelj-brodice/translations/en/izbjegavanje-sudara-questions";
import karteNavigacijaLessons from "@/content/voditelj-brodice/translations/en/karte-navigacija-lessons";
import karteNavigacijaQuestions from "@/content/voditelj-brodice/translations/en/karte-navigacija-questions";
import meta from "@/content/voditelj-brodice/translations/en/meta";
import meteorologijaLessons from "@/content/voditelj-brodice/translations/en/meteorologija-lessons";
import meteorologijaQuestions from "@/content/voditelj-brodice/translations/en/meteorologija-questions";
import motoristikaLessons from "@/content/voditelj-brodice/translations/en/motoristika-lessons";
import motoristikaQuestions from "@/content/voditelj-brodice/translations/en/motoristika-questions";
import plovneOznakeLessons from "@/content/voditelj-brodice/translations/en/plovne-oznake-lessons";
import plovneOznakeQuestions from "@/content/voditelj-brodice/translations/en/plovne-oznake-questions";
import pomorstvoManevriranjeLessons from "@/content/voditelj-brodice/translations/en/pomorstvo-manevriranje-lessons";
import pomorstvoManevriranjeQuestions from "@/content/voditelj-brodice/translations/en/pomorstvo-manevriranje-questions";
import propisiLessons from "@/content/voditelj-brodice/translations/en/propisi-lessons";
import propisiQuestions from "@/content/voditelj-brodice/translations/en/propisi-questions";
import sigurnostPrvaPomocLessons from "@/content/voditelj-brodice/translations/en/sigurnost-prva-pomoc-lessons";
import sigurnostPrvaPomocQuestions from "@/content/voditelj-brodice/translations/en/sigurnost-prva-pomoc-questions";
import svjetlaZnakoviLessons from "@/content/voditelj-brodice/translations/en/svjetla-znakovi-lessons";
import svjetlaZnakoviQuestions from "@/content/voditelj-brodice/translations/en/svjetla-znakovi-questions";
import vhfRadioLessons from "@/content/voditelj-brodice/translations/en/vhf-radio-lessons";
import vhfRadioQuestions from "@/content/voditelj-brodice/translations/en/vhf-radio-questions";
import type { ICourseTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: ICourseTranslation = {
	...areas,
	...meta,
	glossary,
	lessons: [
		introLesson,
		...karteNavigacijaLessons,
		...plovneOznakeLessons,
		...svjetlaZnakoviLessons,
		...izbjegavanjeSudaraLessons,
		...meteorologijaLessons,
		...pomorstvoManevriranjeLessons,
		...sigurnostPrvaPomocLessons,
		...propisiLessons,
		...motoristikaLessons,
		...vhfRadioLessons,
	],
	questions: [
		...karteNavigacijaQuestions,
		...plovneOznakeQuestions,
		...svjetlaZnakoviQuestions,
		...izbjegavanjeSudaraQuestions,
		...meteorologijaQuestions,
		...pomorstvoManevriranjeQuestions,
		...sigurnostPrvaPomocQuestions,
		...propisiQuestions,
		...motoristikaQuestions,
		...vhfRadioQuestions,
	],
	studyCards: [
		...cardsQa,
		...cardsTopics,
		...cardsOral,
		...cardsPractical,
		...cardsRadio,
	],
};

export default translation;
