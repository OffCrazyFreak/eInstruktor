import type { IGlossaryTerm } from "@/content/types";
import izbjegavanjeSudara from "@/content/voditelj-brodice/glossary/izbjegavanje-sudara";
import karteNavigacija from "@/content/voditelj-brodice/glossary/karte-navigacija";
import meteorologija from "@/content/voditelj-brodice/glossary/meteorologija";
import motoristika from "@/content/voditelj-brodice/glossary/motoristika";
import plovneOznake from "@/content/voditelj-brodice/glossary/plovne-oznake";
import pomorstvoManevriranje from "@/content/voditelj-brodice/glossary/pomorstvo-manevriranje";
import propisi from "@/content/voditelj-brodice/glossary/propisi";
import sigurnostPrvaPomoc from "@/content/voditelj-brodice/glossary/sigurnost-prva-pomoc";
import svjetlaZnakovi from "@/content/voditelj-brodice/glossary/svjetla-znakovi";
import vhfRadio from "@/content/voditelj-brodice/glossary/vhf-radio";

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
