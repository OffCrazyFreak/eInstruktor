import areas from "@/content/voditelj-brodice/translations/de/areas";
import cardsOral from "@/content/voditelj-brodice/translations/de/cards-oral";
import cardsPractical from "@/content/voditelj-brodice/translations/de/cards-practical";
import cardsQa from "@/content/voditelj-brodice/translations/de/cards-qa";
import cardsRadio from "@/content/voditelj-brodice/translations/de/cards-radio";
import cardsTopics from "@/content/voditelj-brodice/translations/de/cards-topics";
import glossary from "@/content/voditelj-brodice/translations/de/glossary";
import introLesson from "@/content/voditelj-brodice/translations/de/intro-lesson";
import izbjegavanjeSudaraLessons from "@/content/voditelj-brodice/translations/de/izbjegavanje-sudara-lessons";
import izbjegavanjeSudaraQuestions from "@/content/voditelj-brodice/translations/de/izbjegavanje-sudara-questions";
import karteNavigacijaLessons from "@/content/voditelj-brodice/translations/de/karte-navigacija-lessons";
import karteNavigacijaQuestions from "@/content/voditelj-brodice/translations/de/karte-navigacija-questions";
import meta from "@/content/voditelj-brodice/translations/de/meta";
import meteorologijaLessons from "@/content/voditelj-brodice/translations/de/meteorologija-lessons";
import meteorologijaQuestions from "@/content/voditelj-brodice/translations/de/meteorologija-questions";
import motoristikaLessons from "@/content/voditelj-brodice/translations/de/motoristika-lessons";
import motoristikaQuestions from "@/content/voditelj-brodice/translations/de/motoristika-questions";
import plovneOznakeLessons from "@/content/voditelj-brodice/translations/de/plovne-oznake-lessons";
import plovneOznakeQuestions from "@/content/voditelj-brodice/translations/de/plovne-oznake-questions";
import pomorstvoManevriranjeLessons from "@/content/voditelj-brodice/translations/de/pomorstvo-manevriranje-lessons";
import pomorstvoManevriranjeQuestions from "@/content/voditelj-brodice/translations/de/pomorstvo-manevriranje-questions";
import propisiLessons from "@/content/voditelj-brodice/translations/de/propisi-lessons";
import propisiQuestions from "@/content/voditelj-brodice/translations/de/propisi-questions";
import sigurnostPrvaPomocLessons from "@/content/voditelj-brodice/translations/de/sigurnost-prva-pomoc-lessons";
import sigurnostPrvaPomocQuestions from "@/content/voditelj-brodice/translations/de/sigurnost-prva-pomoc-questions";
import svjetlaZnakoviLessons from "@/content/voditelj-brodice/translations/de/svjetla-znakovi-lessons";
import svjetlaZnakoviQuestions from "@/content/voditelj-brodice/translations/de/svjetla-znakovi-questions";
import vhfRadioLessons from "@/content/voditelj-brodice/translations/de/vhf-radio-lessons";
import vhfRadioQuestions from "@/content/voditelj-brodice/translations/de/vhf-radio-questions";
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
