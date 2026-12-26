import { buildKrill, buildFry, buildNeedle, buildCrab, buildPuffer } from './faunaShallows.js';
import { buildJelly, buildTurtle, buildBarracuda, buildEel, buildAngler } from './faunaMid.js';
import { buildShark, buildSquid } from './faunaDeep.js';
import { buildOrca, buildLeviathan } from './faunaApex.js';
import {
  buildMinnow,
  buildGrazer,
  buildMantis,
  buildParrot,
  buildMoray,
  buildManta,
  buildSardine,
  buildShrimp,
  buildEmberCrab,
  buildCinder,
  buildLantern,
  buildGulper,
} from './faunaBiomes.js';

export const FAUNA_BUILDERS = {
  krill: buildKrill,
  fry: buildFry,
  needle: buildNeedle,
  crab: buildCrab,
  puffer: buildPuffer,
  jelly: buildJelly,
  turtle: buildTurtle,
  barracuda: buildBarracuda,
  eel: buildEel,
  angler: buildAngler,
  shark: buildShark,
  squid: buildSquid,
  orca: buildOrca,
  leviathan: buildLeviathan,
  minnow: buildMinnow,
  grazer: buildGrazer,
  mantis: buildMantis,
  parrot: buildParrot,
  moray: buildMoray,
  sardine: buildSardine,
  manta: buildManta,
  shrimp: buildShrimp,
  embercrab: buildEmberCrab,
  cinder: buildCinder,
  lantern: buildLantern,
  gulper: buildGulper,
};

export function buildFaunaModel(type) {
  const builder = FAUNA_BUILDERS[type];
  if (!builder) throw new Error(`Unknown fauna type: ${type}`);
  return builder();
}
