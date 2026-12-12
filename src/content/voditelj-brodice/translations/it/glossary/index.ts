import type { IGlossaryTerm } from "@/content/types";
import izbjegavanjeSudara from "@/content/voditelj-brodice/translations/it/glossary/izbjegavanje-sudara";
import karteNavigacija from "@/content/voditelj-brodice/translations/it/glossary/karte-navigacija";
import meteorologija from "@/content/voditelj-brodice/translations/it/glossary/meteorologija";
import motoristika from "@/content/voditelj-brodice/translations/it/glossary/motoristika";
import plovneOznake from "@/content/voditelj-brodice/translations/it/glossary/plovne-oznake";
import pomorstvoManevriranje from "@/content/voditelj-brodice/translations/it/glossary/pomorstvo-manevriranje";
import propisi from "@/content/voditelj-brodice/translations/it/glossary/propisi";
import sigurnostPrvaPomoc from "@/content/voditelj-brodice/translations/it/glossary/sigurnost-prva-pomoc";
import svjetlaZnakovi from "@/content/voditelj-brodice/translations/it/glossary/svjetla-znakovi";
import vhfRadio from "@/content/voditelj-brodice/translations/it/glossary/vhf-radio";

const glossary: IGlossaryTerm[] = [
	...karteNavigacija,
	...plovneOznake,
	...svjetlaZnakovi,
	...izbjegavanjeSudara,
	...meteorologija,
	...pomorstvoManevriranje,
	...sigurnostPrvaPomoc,
	...propisi,
	...motoristika,
	...vhfRadio,
];

export default glossary;
