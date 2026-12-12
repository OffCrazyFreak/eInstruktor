import areas from "@/content/voditelj-brodice/translations/it/areas";
import cardsOral from "@/content/voditelj-brodice/translations/it/cards-oral";
import cardsPractical from "@/content/voditelj-brodice/translations/it/cards-practical";
import cardsQa from "@/content/voditelj-brodice/translations/it/cards-qa";
import cardsRadio from "@/content/voditelj-brodice/translations/it/cards-radio";
import cardsTopics from "@/content/voditelj-brodice/translations/it/cards-topics";
import glossary from "@/content/voditelj-brodice/translations/it/glossary";
import introLesson from "@/content/voditelj-brodice/translations/it/intro-lesson";
import izbjegavanjeSudaraLessons from "@/content/voditelj-brodice/translations/it/izbjegavanje-sudara-lessons";
import izbjegavanjeSudaraQuestions from "@/content/voditelj-brodice/translations/it/izbjegavanje-sudara-questions";
import karteNavigacijaLessons from "@/content/voditelj-brodice/translations/it/karte-navigacija-lessons";
import karteNavigacijaQuestions from "@/content/voditelj-brodice/translations/it/karte-navigacija-questions";
import meta from "@/content/voditelj-brodice/translations/it/meta";
import meteorologijaLessons from "@/content/voditelj-brodice/translations/it/meteorologija-lessons";
import meteorologijaQuestions from "@/content/voditelj-brodice/translations/it/meteorologija-questions";
import motoristikaLessons from "@/content/voditelj-brodice/translations/it/motoristika-lessons";
import motoristikaQuestions from "@/content/voditelj-brodice/translations/it/motoristika-questions";
import plovneOznakeLessons from "@/content/voditelj-brodice/translations/it/plovne-oznake-lessons";
import plovneOznakeQuestions from "@/content/voditelj-brodice/translations/it/plovne-oznake-questions";
import pomorstvoManevriranjeLessons from "@/content/voditelj-brodice/translations/it/pomorstvo-manevriranje-lessons";
import pomorstvoManevriranjeQuestions from "@/content/voditelj-brodice/translations/it/pomorstvo-manevriranje-questions";
import propisiLessons from "@/content/voditelj-brodice/translations/it/propisi-lessons";
import propisiQuestions from "@/content/voditelj-brodice/translations/it/propisi-questions";
import sigurnostPrvaPomocLessons from "@/content/voditelj-brodice/translations/it/sigurnost-prva-pomoc-lessons";
import sigurnostPrvaPomocQuestions from "@/content/voditelj-brodice/translations/it/sigurnost-prva-pomoc-questions";
import svjetlaZnakoviLessons from "@/content/voditelj-brodice/translations/it/svjetla-znakovi-lessons";
import svjetlaZnakoviQuestions from "@/content/voditelj-brodice/translations/it/svjetla-znakovi-questions";
import vhfRadioLessons from "@/content/voditelj-brodice/translations/it/vhf-radio-lessons";
import vhfRadioQuestions from "@/content/voditelj-brodice/translations/it/vhf-radio-questions";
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
