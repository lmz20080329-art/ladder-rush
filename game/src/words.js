// The word list and the ladders for Ladder Rush.
//
// Every word is a common four-letter English word, written out by hand for
// this game. The game only ever accepts a word from this list, so a player
// can never be told a real word is wrong because some dictionary forgot it.
// Each level's ladder is a chain of one-letter changes; the canonical path
// below is the shortest one, and the hint button walks it for you.

// The six ladders. Each one is start -> target, with the canonical rungs
// between them. A player may find their own route; any real word that
// changes exactly one letter counts.
export const LEVELS = [
  { start: 'COLD', target: 'WARM', path: ['COLD', 'CORD', 'WORD', 'WORM', 'WARM'], tip: 'Warm up a cold word, one letter at a time.' },
  { start: 'HEAD', target: 'TAIL', path: ['HEAD', 'HEAL', 'TEAL', 'TELL', 'TALL', 'TAIL'], tip: 'From the top of you to the end of a cat.' },
  { start: 'LOVE', target: 'HATE', path: ['LOVE', 'MOVE', 'MOTE', 'MATE', 'HATE'], tip: 'The shortest distance between love and hate.' },
  { start: 'SOUP', target: 'BOWL', path: ['SOUP', 'SOUR', 'FOUR', 'FOWL', 'BOWL'], tip: 'Dinner, served one letter at a time.' },
  { start: 'FISH', target: 'BIRD', path: ['FISH', 'FIST', 'LIST', 'LINT', 'LINE', 'LONE', 'BONE', 'BINE', 'BIRD'], tip: 'The long climb: from the sea to the sky.' },
  { start: 'CATS', target: 'DOGS', path: ['CATS', 'COTS', 'DOTS', 'DOGS'], tip: 'Old rivals, three letters apart.' },
];

// Seconds on the clock for each level.
export const LEVEL_SECONDS = 90;

// Common four-letter words. Deliberately ordinary: if a word feels like a
// word your gran would know, it is probably here.
export const WORDS = new Set([
  'ABLE', 'ACID', 'AGED', 'ALSO', 'AREA', 'ARMY', 'AWAY', 'BABY',
  'BACK', 'BAKE', 'BALL', 'BAND', 'BANK', 'BARE', 'BARK', 'BARN',
  'BASE', 'BATH', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BEEF', 'BEEN',
  'BEER', 'BELL', 'BELT', 'BEND', 'BEST', 'BIKE', 'BILL', 'BIND',
  'BINE', 'BIRD', 'BITE', 'BLOW', 'BLUE', 'BOAR', 'BOAT', 'BODY',
  'BOIL', 'BOLD', 'BOLT', 'BOND', 'BONE', 'BOOK', 'BOOM', 'BOOT',
  'BORE', 'BORN', 'BOSS', 'BOTH', 'BOUT', 'BOWL', 'BULB', 'BULK',
  'BULL', 'BUMP', 'BURN', 'BURY', 'BUSH', 'BUSY', 'CAFE', 'CAGE',
  'CAKE', 'CALL', 'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD',
  'CARE', 'CARP', 'CART', 'CASE', 'CASH', 'CAST', 'CATS', 'CAVE',
  'CELL', 'CENT', 'CHAP', 'CHAR', 'CHAT', 'CHEF', 'CHEW', 'CHIN',
  'CHIP', 'CHOP', 'CITE', 'CITY', 'CLAD', 'CLAM', 'CLAN', 'CLAP',
  'CLAW', 'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE',
  'COIL', 'COIN', 'COLD', 'COLT', 'COMB', 'COME', 'CONE', 'COOK',
  'COOL', 'COPE', 'COPY', 'CORD', 'CORE', 'CORK', 'CORN', 'COST',
  'COTE', 'COTS', 'COUP', 'COVE', 'CRAB', 'CREW', 'CRIB', 'CROP',
  'CROW', 'CUBE', 'CUFF', 'CULL', 'CULT', 'CURE', 'CURL', 'DAME',
  'DAMP', 'DARE', 'DARK', 'DARN', 'DART', 'DASH', 'DATA', 'DATE',
  'DAWN', 'DAYS', 'DEAD', 'DEAL', 'DEAN', 'DEAR', 'DEBT', 'DECK',
  'DEED', 'DEEM', 'DEEP', 'DEER', 'DELL', 'DEMO', 'DENT', 'DENY',
  'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME', 'DINE', 'DING',
  'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOGS', 'DOLE', 'DOLL',
  'DOME', 'DONE', 'DOOR', 'DOSE', 'DOTE', 'DOTS', 'DOVE', 'DOWN',
  'DRAG', 'DRAW', 'DREW', 'DRIP', 'DROP', 'DRUM', 'DUCK', 'DUDE',
  'DUEL', 'DUES', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUNE', 'DUSK',
  'DUST', 'DUTY', 'EACH', 'EARL', 'EARN', 'EARS', 'EASE', 'EAST',
  'EASY', 'EATS', 'ECHO', 'EDGE', 'EDIT', 'EGGS', 'ELSE', 'EMIT',
  'ENDS', 'EPIC', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'FACE', 'FACT',
  'FADE', 'FAIL', 'FAIR', 'FALL', 'FAME', 'FANG', 'FANS', 'FARE',
  'FARM', 'FAST', 'FATE', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEET',
  'FELL', 'FELT', 'FEND', 'FERN', 'FEST', 'FILE', 'FILL', 'FILM',
  'FIND', 'FINE', 'FINS', 'FIRE', 'FIRM', 'FISH', 'FIST', 'FITS',
  'FIVE', 'FLAG', 'FLAT', 'FLAW', 'FLEA', 'FLED', 'FLEW', 'FLIP',
  'FLOW', 'FOAL', 'FOAM', 'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD',
  'FOOL', 'FOOT', 'FORD', 'FORE', 'FORK', 'FORM', 'FORT', 'FOUL',
  'FOUR', 'FOWL', 'FREE', 'FROG', 'FROM', 'FUEL', 'FULL', 'FUND',
  'FUNK', 'FUSE', 'FUSS', 'GAIN', 'GALE', 'GAME', 'GANG', 'GARB',
  'GATE', 'GAVE', 'GAZE', 'GEAR', 'GEMS', 'GENE', 'GENT', 'GERM',
  'GIFT', 'GILL', 'GIRL', 'GIVE', 'GLAD', 'GLAM', 'GLEE', 'GLEN',
  'GLUE', 'GOAL', 'GOAT', 'GOES', 'GOLD', 'GOLF', 'GONE', 'GOOD',
  'GORE', 'GOWN', 'GRAB', 'GRAM', 'GRAN', 'GRAY', 'GREW', 'GREY',
  'GRID', 'GRIM', 'GRIN', 'GRIP', 'GRIT', 'GROW', 'GRUB', 'GULF',
  'GULL', 'GULP', 'GUST', 'GUTS', 'GUYS', 'HAIL', 'HAIR', 'HALE',
  'HALF', 'HALL', 'HALT', 'HAND', 'HANG', 'HARD', 'HARM', 'HARP',
  'HATE', 'HAUL', 'HAVE', 'HAWK', 'HAZE', 'HEAD', 'HEAL', 'HEAP',
  'HEAR', 'HEAT', 'HEEL', 'HEIR', 'HELD', 'HELL', 'HELP', 'HERB',
  'HERD', 'HERE', 'HERO', 'HIDE', 'HIGH', 'HILL', 'HINT', 'HIRE',
  'HISS', 'HITS', 'HOLE', 'HOLY', 'HOME', 'HONE', 'HOOD', 'HOOK',
  'HOOP', 'HOPE', 'HORN', 'HOSE', 'HOST', 'HOUR', 'HOWL', 'HUGE',
  'HULL', 'HUNT', 'HURL', 'HURT', 'HUSH', 'HYPE', 'ICON', 'IDEA',
  'IDLE', 'INCH', 'INTO', 'IONS', 'IRIS', 'IRON', 'ISLE', 'ITCH',
  'ITEM', 'JAIL', 'JAZZ', 'JEAN', 'JEEP', 'JEST', 'JETS', 'JOBS',
  'JOIN', 'JOKE', 'JOLT', 'JUMP', 'JUNE', 'JUNK', 'JURY', 'JUST',
  'JUTE', 'KEEN', 'KEEP', 'KEPT', 'KICK', 'KIDS', 'KILL', 'KIND',
  'KING', 'KISS', 'KITE', 'KITS', 'KNEE', 'KNEW', 'KNIT', 'KNOB',
  'KNOT', 'KNOW', 'LACE', 'LACK', 'LADY', 'LAID', 'LAKE', 'LAMB',
  'LAMP', 'LAND', 'LANE', 'LAPS', 'LARD', 'LARK', 'LASH', 'LAST',
  'LATE', 'LAWN', 'LAWS', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN',
  'LEAP', 'LEEK', 'LEFT', 'LEGS', 'LEND', 'LENS', 'LENT', 'LESS',
  'LIAR', 'LICE', 'LICK', 'LIDS', 'LIED', 'LIES', 'LIFE', 'LIFT',
  'LIKE', 'LILY', 'LIME', 'LINE', 'LINK', 'LINT', 'LION', 'LIPS',
  'LIST', 'LIVE', 'LOAD', 'LOAF', 'LOAN', 'LOCK', 'LOFT', 'LOGS',
  'LONE', 'LONG', 'LOOK', 'LOOM', 'LOOP', 'LORD', 'LORE', 'LOSE',
  'LOSS', 'LOST', 'LOTS', 'LOUD', 'LOVE', 'LUCK', 'LUMP', 'LUNG',
  'LURE', 'LUSH', 'MADE', 'MAID', 'MAIL', 'MAIN', 'MAKE', 'MALE',
  'MALL', 'MALT', 'MAMA', 'MANY', 'MAPS', 'MARE', 'MARK', 'MARS',
  'MART', 'MASK', 'MASS', 'MAST', 'MATE', 'MATH', 'MATS', 'MATT',
  'MAZE', 'MEAL', 'MEAN', 'MEAT', 'MEET', 'MELT', 'MEMO', 'MEND',
  'MENU', 'MEOW', 'MERE', 'MESS', 'MICE', 'MILD', 'MILE', 'MILK',
  'MILL', 'MIND', 'MINE', 'MINI', 'MINT', 'MIRE', 'MISS', 'MIST',
  'MITE', 'MOAN', 'MOCK', 'MODE', 'MOLD', 'MOLE', 'MOLL', 'MOLT',
  'MONK', 'MOOD', 'MOON', 'MOOR', 'MOPE', 'MORE', 'MORN', 'MOSS',
  'MOST', 'MOTE', 'MOTH', 'MOVE', 'MUCH', 'MUFF', 'MULE', 'MULL',
  'MUSE', 'MUSH', 'MUST', 'MUTE', 'MYTH', 'NAIL', 'NAME', 'NAPE',
  'NAPS', 'NARY', 'NAVE', 'NAVY', 'NEAR', 'NEAT', 'NECK', 'NEED',
  'NEST', 'NEWS', 'NEXT', 'NICE', 'NICK', 'NIGH', 'NINE', 'NODE',
  'NONE', 'NOOK', 'NOON', 'NOPE', 'NORM', 'NOSE', 'NOTE', 'NOUN',
  'NOVA', 'NUDE', 'NULL', 'NUMB', 'NUNS', 'NUTS', 'OARS', 'OATH',
  'OATS', 'OBEY', 'ODDS', 'ODOR', 'OKAY', 'OMEN', 'OMIT', 'ONCE',
  'ONES', 'ONLY', 'ONTO', 'OPEN', 'OPTS', 'ORAL', 'ORBS', 'OUCH',
  'OURS', 'OVAL', 'OVEN', 'OVER', 'OWLS', 'OWNS', 'OXEN', 'PACE',
  'PACK', 'PACT', 'PADS', 'PAGE', 'PAID', 'PAIL', 'PAIN', 'PAIR',
  'PALE', 'PALM', 'PANE', 'PANG', 'PANS', 'PANT', 'PAPA', 'PARK',
  'PART', 'PASS', 'PAST', 'PATH', 'PATS', 'PAWS', 'PEAK', 'PEAL',
  'PEAR', 'PEAS', 'PEAT', 'PECK', 'PEEK', 'PEEL', 'PEEP', 'PEER',
  'PEGS', 'PELT', 'PEND', 'PENS', 'PEON', 'PEST', 'PETS', 'PICK',
  'PIER', 'PIGS', 'PILE', 'PILL', 'PINE', 'PING', 'PINK', 'PINS',
  'PINT', 'PIPE', 'PIPS', 'PISS', 'PITY', 'PLAN', 'PLAY', 'PLEA',
  'PLOT', 'PLOW', 'PLUG', 'PLUM', 'PLUS', 'POEM', 'POET', 'POLE',
  'POLL', 'POND', 'POOL', 'POOR', 'POPE', 'PORE', 'PORK', 'PORT',
  'POSE', 'POSH', 'POST', 'POTS', 'POUR', 'POUT', 'PRAY', 'PREP',
  'PROW', 'PUFF', 'PULL', 'PULP', 'PUMP', 'PURE', 'PUSH', 'PUTS',
  'PUTT', 'QUAD', 'QUIP', 'QUIT', 'RACE', 'RACK', 'RAGE', 'RAID',
  'RAIL', 'RAIN', 'RAKE', 'RANG', 'RANK', 'RANT', 'RARE', 'RASH',
  'RATE', 'RATS', 'RAVE', 'RAYS', 'RAZE', 'READ', 'REAL', 'REAP',
  'REAR', 'REED', 'REEL', 'REIN', 'RELY', 'RENT', 'REST', 'RICE',
  'RICH', 'RIDE', 'RING', 'RIOT', 'RIPE', 'RISE', 'RISK', 'ROAD',
  'ROAR', 'ROBE', 'ROCK', 'RODE', 'ROLE', 'ROLL', 'ROOF', 'ROOM',
  'ROOT', 'ROPE', 'ROSE', 'RUDE', 'RUIN', 'RULE', 'RUSH', 'RUST',
  'SAFE', 'SAIL', 'SAKE', 'SALE', 'SALT', 'SAME', 'SAND', 'SANE',
  'SANG', 'SANK', 'SASH', 'SAVE', 'SCAN', 'SEAL', 'SEAT', 'SEED',
  'SEEK', 'SEEM', 'SEEN', 'SELF', 'SELL', 'SEND', 'SENT', 'SHIP',
  'SHOE', 'SHOP', 'SHOT', 'SHOW', 'SHUT', 'SICK', 'SIDE', 'SIGH',
  'SIGN', 'SILK', 'SING', 'SINK', 'SITE', 'SIZE', 'SKIN', 'SLIM',
  'SLIP', 'SLOW', 'SNAP', 'SNOW', 'SOAP', 'SOCK', 'SODA', 'SOFA',
  'SOFT', 'SOIL', 'SOLD', 'SOME', 'SONG', 'SOON', 'SORT', 'SOUL',
  'SOUP', 'SOUR', 'SPIN', 'SPOT', 'STAR', 'STAY', 'STEM', 'STEP',
  'STOP', 'SUCH', 'SUIT', 'SURE', 'SWAN', 'SWAP', 'SWIM', 'TAIL',
  'TAKE', 'TALE', 'TALK', 'TALL', 'TANK', 'TAPE', 'TASK', 'TEAL',
  'TEAM', 'TEAR', 'TEEN', 'TELL', 'TEND', 'TENT', 'TERM', 'TEST',
  'TEXT', 'THAN', 'THAT', 'THEM', 'THEN', 'THEY', 'THIN', 'THIS',
  'THUS', 'TIDE', 'TILL', 'TIME', 'TINY', 'TIRE', 'TOLD', 'TONE',
  'TOOL', 'TOUR', 'TOWN', 'TREE', 'TRIP', 'TRUE', 'TUBE', 'TUNE',
  'TURN', 'TWIN', 'TYPE', 'UGLY', 'UNIT', 'UPON', 'USED', 'USER',
  'VARY', 'VAST', 'VERB', 'VERY', 'VIEW', 'VINE', 'VOTE', 'WAGE',
  'WAIT', 'WAKE', 'WALK', 'WALL', 'WANT', 'WARM', 'WARN', 'WASH',
  'WAVE', 'WEAK', 'WEAR', 'WEEK', 'WELL', 'WEST', 'WHAT', 'WHEN',
  'WHOM', 'WIDE', 'WIFE', 'WILD', 'WILL', 'WIND', 'WINE', 'WING',
  'WIPE', 'WIRE', 'WISE', 'WISH', 'WITH', 'WOLF', 'WOOD', 'WORD',
  'WORK', 'WORM', 'WRAP', 'YARD', 'YEAR', 'YOUR', 'ZERO', 'ZONE',
  'ZOOM',
]);

// How many letters two words of the same length differ by.
export function letterDistance(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) n += 1;
  return n;
}

// Every word in the list that is one letter away from `word`.
export function oneLetterAway(word) {
  const out = [];
  for (const w of WORDS) {
    if (w.length === word.length && letterDistance(w, word) === 1) out.push(w);
  }
  return out;
}

// Shortest path from `from` to `to` through the list (breadth-first search).
// Returns the full chain including both ends, or null when there is none.
export function shortestPath(from, to) {
  if (from === to) return [from];
  const prev = new Map([[from, null]]);
  const queue = [from];
  while (queue.length > 0) {
    const cur = queue.shift();
    for (const next of oneLetterAway(cur)) {
      if (prev.has(next)) continue;
      prev.set(next, cur);
      if (next === to) {
        const chain = [to];
        let at = to;
        while (prev.get(at) !== null) {
          at = prev.get(at);
          chain.unshift(at);
        }
        return chain;
      }
      queue.push(next);
    }
  }
  return null;
}
