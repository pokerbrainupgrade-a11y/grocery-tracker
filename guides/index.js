// Hand-written cooking guides, one file per collection, keyed by recipe ID. A guide is used only while its
// `source` hash matches the recipe's ingredients + notes (Family: the card text); see guide-model.js.
import {HEALTHY_GUIDES} from './healthy.js';
import {AIP_GUIDES} from './aip.js';
import {FAMILY_GUIDES} from './family.js';
import {VIDEO_GUIDES} from './videos.js';
import {STARTER_GUIDES} from './starter.js';
export const GUIDES={...STARTER_GUIDES,...HEALTHY_GUIDES,...AIP_GUIDES,...FAMILY_GUIDES,...VIDEO_GUIDES};
