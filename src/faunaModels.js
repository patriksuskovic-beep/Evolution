import { buildKrill, buildFry, buildNeedle, buildCrab, buildPuffer } from './faunaShallows.js';
import { buildJelly, buildTurtle, buildBarracuda, buildEel, buildAngler } from './faunaMid.js';
import { buildShark, buildSquid } from './faunaDeep.js';
import { buildOrca, buildLeviathan } from './faunaApex.js';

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
};

export function buildFaunaModel(type) {
  const builder = FAUNA_BUILDERS[type];
  if (!builder) throw new Error(`Unknown fauna type: ${type}`);
  return builder();
}
