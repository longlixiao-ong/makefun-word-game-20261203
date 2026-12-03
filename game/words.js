// words.js — CHAINSPELL's built-in dictionary: plain, common English words
// (3-7 letters), written for this game. The game only accepts words from
// this list, so every valid word is one a player can reasonably know.
export const WORDS = [
  // A
  'able', 'about', 'above', 'act', 'add', 'admit', 'adopt', 'after', 'again', 'age',
  'agent', 'ago', 'agree', 'ahead', 'air', 'alarm', 'album', 'alert', 'alike', 'alive',
  'allow', 'almost', 'alone', 'along', 'aloud', 'alpha', 'also', 'alter', 'among', 'angel',
  'anger', 'angle', 'angry', 'animal', 'answer', 'ant', 'any', 'apart', 'apple', 'apply',
  'area', 'argue', 'arm', 'army', 'around', 'arrive', 'art', 'ash', 'ask', 'asleep',
  'atlas', 'atom', 'avoid', 'awake', 'award', 'aware', 'away', 'awful',
  // B
  'baby', 'back', 'bad', 'bag', 'bake', 'ball', 'band', 'bank', 'bar', 'bare',
  'bark', 'barn', 'base', 'basic', 'basket', 'bath', 'battle', 'bay', 'beach', 'beam',
  'bean', 'bear', 'beard', 'beast', 'beat', 'beauty', 'become', 'bed', 'bee', 'beef',
  'been', 'beer', 'before', 'began', 'begin', 'behind', 'being', 'believe', 'bell', 'belong',
  'below', 'belt', 'bench', 'bend', 'bent', 'berry', 'beside', 'best', 'bet', 'better',
  'beyond', 'big', 'bill', 'bird', 'birth', 'bit', 'bite', 'black', 'blade', 'blame',
  'blank', 'blast', 'bleed', 'blend', 'bless', 'blind', 'block', 'blood', 'blow', 'blue',
  'board', 'boat', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond', 'bone', 'book',
  'boost', 'boot', 'border', 'born', 'borrow', 'boss', 'both', 'bottle', 'bottom', 'bought',
  'bound', 'bowl', 'box', 'boy', 'brain', 'branch', 'brave', 'bread', 'break', 'breath',
  'breeze', 'brick', 'bridge', 'brief', 'bright', 'bring', 'broad', 'broke', 'brook', 'broom',
  'brother', 'brown', 'brush', 'bubble', 'bucket', 'build', 'built', 'bulb', 'bulk', 'bull',
  'bunch', 'burn', 'burst', 'bury', 'bus', 'bush', 'busy', 'but', 'butter', 'button',
  'buy', 'buzz',
  // C
  'cabin', 'cable', 'cake', 'calm', 'came', 'camp', 'can', 'cancel', 'candy', 'cap',
  'cape', 'capital', 'captain', 'car', 'card', 'care', 'careful', 'carry', 'cart', 'case',
  'cash', 'cast', 'castle', 'cat', 'catch', 'cattle', 'cause', 'ceiling', 'center', 'chain',
  'chair', 'chalk', 'chance', 'change', 'channel', 'charge', 'charm', 'chart', 'chase', 'cheap',
  'check', 'cheese', 'chest', 'chicken', 'chief', 'child', 'chip', 'choice', 'choose', 'chop',
  'church', 'circle', 'citizen', 'city', 'civil', 'claim', 'class', 'claw', 'clay', 'clean',
  'clear', 'clerk', 'clever', 'click', 'cliff', 'climb', 'clock', 'close', 'cloth', 'cloud',
  'club', 'coach', 'coast', 'coat', 'code', 'coffee', 'coin', 'cold', 'collect', 'college',
  'color', 'column', 'comb', 'come', 'comfort', 'comic', 'common', 'company', 'compare', 'compass',
  'complete', 'cook', 'cool', 'copper', 'copy', 'cord', 'core', 'corn', 'corner', 'correct',
  'cost', 'cotton', 'couch', 'could', 'count', 'country', 'course', 'court', 'cousin', 'cover',
  'crack', 'craft', 'crash', 'crawl', 'crazy', 'cream', 'create', 'credit', 'crew', 'cried',
  'crime', 'crop', 'cross', 'crowd', 'crown', 'cruel', 'crush', 'cry', 'cup', 'cure',
  'curious', 'curl', 'current', 'curtain', 'curve', 'custom', 'cut',
  // D
  'dad', 'daily', 'dairy', 'damage', 'dance', 'danger', 'dark', 'date', 'daughter', 'dawn',
  'day', 'dead', 'deal', 'dear', 'death', 'debate', 'debt', 'decade', 'decide', 'deep',
  'deer', 'defeat', 'defend', 'degree', 'delay', 'delight', 'demand', 'den', 'dense', 'dentist',
  'deny', 'depend', 'deposit', 'depth', 'describe', 'desert', 'design', 'desk', 'detail', 'detect',
  'develop', 'device', 'devil', 'diagram', 'dial', 'diamond', 'diary', 'dice', 'die', 'diet',
  'differ', 'difficult', 'dig', 'digital', 'dim', 'dinner', 'direct', 'dirt', 'dirty', 'discover',
  'dish', 'disk', 'display', 'distance', 'dive', 'divide', 'do', 'doctor', 'dog', 'doll',
  'dollar', 'door', 'double', 'doubt', 'down', 'dozen', 'draft', 'drag', 'dragon', 'drain',
  'drama', 'draw', 'dream', 'dress', 'drift', 'drink', 'drive', 'drop', 'drum', 'dry',
  'duck', 'due', 'dull', 'dust', 'duty',
  // E
  'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'east', 'easy', 'eat',
  'echo', 'edge', 'edit', 'effect', 'effort', 'egg', 'eight', 'either', 'elbow', 'elder',
  'elect', 'elegant', 'element', 'elephant', 'else', 'email', 'embrace', 'emerge', 'emotion', 'empire',
  'employ', 'empty', 'end', 'enemy', 'energy', 'engine', 'enjoy', 'enough', 'enter', 'entire',
  'entry', 'envelope', 'equal', 'era', 'erase', 'error', 'escape', 'essay', 'estate', 'even',
  'event', 'every', 'exact', 'examine', 'example', 'exceed', 'except', 'exchange', 'excite', 'excuse',
  'exercise', 'exhibit', 'exist', 'exit', 'expand', 'expect', 'explain', 'explore', 'export', 'express',
  'extend', 'extra', 'eye',
  // F
  'face', 'fact', 'factor', 'fail', 'fair', 'faith', 'fall', 'false', 'family', 'famous',
  'fan', 'fancy', 'far', 'farm', 'fast', 'fat', 'fate', 'father', 'fault', 'favor',
  'fear', 'feast', 'feather', 'feature', 'february', 'fee', 'feed', 'feel', 'feet', 'fell',
  'fellow', 'fence', 'ferry', 'festival', 'fetch', 'fever', 'few', 'field', 'fierce', 'fight',
  'figure', 'file', 'fill', 'film', 'final', 'finance', 'find', 'fine', 'finger', 'finish',
  'fire', 'firm', 'first', 'fish', 'fit', 'fix', 'flag', 'flame', 'flash', 'flat',
  'flavor', 'fleet', 'flesh', 'flight', 'float', 'flood', 'floor', 'flour', 'flow', 'flower',
  'fluent', 'fly', 'focus', 'fog', 'fold', 'folk', 'follow', 'food', 'fool', 'foot',
  'for', 'force', 'forest', 'forget', 'fork', 'form', 'formal', 'former', 'fortune', 'forward',
  'found', 'four', 'fox', 'frame', 'free', 'freeze', 'fresh', 'friend', 'frog', 'from',
  'front', 'frost', 'fruit', 'fuel', 'full', 'fun', 'function', 'fund', 'funny', 'fur',
  'furniture', 'future',
  // G
  'gain', 'galaxy', 'game', 'gap', 'garden', 'gas', 'gate', 'gather', 'gave', 'gear',
  'gem', 'general', 'gentle', 'get', 'gift', 'girl', 'give', 'glad', 'glass', 'gleam',
  'glide', 'global', 'glory', 'glove', 'glow', 'go', 'goal', 'goat', 'god', 'gold',
  'golf', 'gone', 'good', 'goose', 'got', 'govern', 'grab', 'grace', 'grade', 'grain',
  'grand', 'grant', 'grape', 'graph', 'grasp', 'grass', 'grateful', 'grave', 'gray', 'great',
  'green', 'greet', 'grey', 'grid', 'grief', 'grin', 'grip', 'ground', 'group', 'grow',
  'growth', 'guard', 'guess', 'guest', 'guide', 'guilt', 'guitar', 'gun',
  // H
  'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard', 'harm',
  'harvest', 'hat', 'hate', 'have', 'hawk', 'hay', 'head', 'heal', 'health', 'hear',
  'heart', 'heat', 'heavy', 'hedge', 'heel', 'height', 'held', 'hello', 'help', 'hen',
  'her', 'herb', 'here', 'hero', 'hers', 'hey', 'hidden', 'hide', 'high', 'hill',
  'him', 'hint', 'hip', 'hire', 'his', 'history', 'hit', 'hobby', 'hold', 'hole',
  'holiday', 'hollow', 'holy', 'home', 'honest', 'honey', 'honor', 'hook', 'hope', 'horn',
  'horse', 'host', 'hot', 'hotel', 'hour', 'house', 'how', 'however', 'huge', 'human',
  'humble', 'humor', 'hundred', 'hunt', 'hurry', 'hurt', 'hut',
  // I
  'ice', 'icon', 'idea', 'ideal', 'identify', 'idle', 'if', 'ignore', 'ill', 'image',
  'imagine', 'impact', 'import', 'improve', 'in', 'inch', 'include', 'income', 'indeed', 'index',
  'indoor', 'industry', 'infant', 'inform', 'ink', 'inner', 'input', 'insect', 'inside', 'insist',
  'inspire', 'install', 'instead', 'instrument', 'insult', 'intend', 'interest', 'into', 'invent', 'invite',
  'involve', 'iron', 'island', 'issue', 'it', 'item',
  // J
  'jacket', 'jail', 'jam', 'january', 'jar', 'jaw', 'jazz', 'jeans', 'jet', 'jewel',
  'job', 'join', 'joint', 'joke', 'joy', 'judge', 'juice', 'july', 'jump', 'june',
  'jungle', 'junior', 'just',
  // K
  'keen', 'keep', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kitchen',
  'knee', 'knife', 'knock', 'know', 'known',
  // L
  'lab', 'label', 'labor', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'lane',
  'language', 'lantern', 'lap', 'large', 'laser', 'last', 'late', 'laugh', 'launch', 'law',
  'lawn', 'layer', 'lazy', 'lead', 'leaf', 'league', 'lean', 'learn', 'least', 'leather',
  'leave', 'lecture', 'left', 'leg', 'legal', 'lemon', 'lend', 'length', 'lens', 'less',
  'lesson', 'let', 'letter', 'level', 'library', 'lid', 'lie', 'life', 'lift', 'light',
  'like', 'likely', 'limb', 'limit', 'line', 'link', 'lion', 'lip', 'liquid', 'list',
  'listen', 'little', 'live', 'load', 'loan', 'local', 'lock', 'log', 'lonely', 'long',
  'look', 'loose', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'low', 'loyal',
  'luck', 'luggage', 'lunch',
  // M
  'machine', 'mad', 'made', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall',
  'man', 'manage', 'manner', 'many', 'map', 'march', 'mark', 'market', 'marry', 'mask',
  'mass', 'master', 'match', 'mate', 'math', 'matter', 'may', 'maybe', 'mayor', 'meal',
  'mean', 'measure', 'meat', 'media', 'meet', 'melt', 'member', 'memory', 'mental', 'mention',
  'menu', 'mere', 'mercy', 'mere', 'mess', 'message', 'metal', 'method', 'middle', 'might',
  'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'mini', 'minute', 'mirror', 'miss',
  'mistake', 'mix', 'mode', 'model', 'modern', 'modest', 'mom', 'moment', 'money', 'month',
  'mood', 'moon', 'moral', 'more', 'morning', 'most', 'mother', 'motion', 'motor', 'mountain',
  'mouse', 'mouth', 'move', 'movie', 'much', 'mud', 'multiple', 'music', 'must', 'mutual',
  'my', 'myself',
  // N
  'nail', 'name', 'narrow', 'nation', 'native', 'natural', 'nature', 'near', 'nearly', 'neat',
  'neck', 'need', 'needle', 'neighbor', 'neither', 'nerve', 'nest', 'net', 'never', 'new',
  'news', 'next', 'nice', 'night', 'nine', 'no', 'noble', 'nod', 'noise', 'none',
  'noon', 'nor', 'normal', 'north', 'nose', 'not', 'note', 'notice', 'novel', 'now',
  'number', 'nurse', 'nut',
  // O
  'oak', 'oasis', 'obey', 'object', 'observe', 'obtain', 'obvious', 'occasion', 'ocean', 'odd',
  'of', 'off', 'offer', 'office', 'officer', 'often', 'oil', 'old', 'on', 'once',
  'one', 'onion', 'only', 'onto', 'open', 'opera', 'opinion', 'oppose', 'option', 'or',
  'orange', 'orbit', 'order', 'ordinary', 'organ', 'origin', 'other', 'ought', 'our', 'out',
  'outcome', 'outer', 'output', 'outside', 'oven', 'over', 'owe', 'own', 'owner', 'ox',
  // P
  'pace', 'pack', 'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'pan', 'panel',
  'panic', 'paper', 'parade', 'parcel', 'parent', 'park', 'part', 'party', 'pass', 'past',
  'path', 'patient', 'pattern', 'pause', 'pay', 'peace', 'peach', 'peak', 'peanut', 'pear',
  'pen', 'pencil', 'people', 'pepper', 'perfect', 'perform', 'perhaps', 'period', 'permit', 'person',
  'pet', 'phase', 'phone', 'photo', 'phrase', 'piano', 'pick', 'picture', 'piece', 'pig',
  'pile', 'pilot', 'pin', 'pink', 'pint', 'pipe', 'pitch', 'pizza', 'place', 'plain',
  'plan', 'plane', 'planet', 'plant', 'plastic', 'plate', 'play', 'pleasant', 'please', 'plenty',
  'plot', 'plug', 'plus', 'pocket', 'poem', 'poet', 'point', 'polar', 'police', 'policy',
  'polite', 'pond', 'pool', 'poor', 'pop', 'popular', 'port', 'pose', 'position', 'possible',
  'post', 'pot', 'potato', 'pound', 'pour', 'powder', 'power', 'praise', 'pray', 'precise',
  'predict', 'prefer', 'prepare', 'present', 'press', 'pretty', 'prevent', 'price', 'pride', 'priest',
  'prime', 'print', 'prior', 'prison', 'private', 'prize', 'probably', 'problem', 'process', 'produce',
  'product', 'profile', 'profit', 'program', 'project', 'promise', 'prompt', 'proof', 'proper', 'protect',
  'proud', 'prove', 'provide', 'public', 'pull', 'pulse', 'pump', 'pupil', 'pure', 'purple',
  'purpose', 'push', 'put',
  // Q
  'quality', 'quarter', 'queen', 'question', 'quick', 'quiet', 'quit', 'quite',
  // R
  'rabbit', 'race', 'radio', 'rail', 'rain', 'raise', 'rally', 'range', 'rank', 'rapid',
  'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read', 'ready', 'real', 'realize',
  'reason', 'recall', 'receive', 'recent', 'recipe', 'record', 'recover', 'red', 'reduce', 'refer',
  'reflect', 'refuse', 'regard', 'region', 'regret', 'regular', 'reject', 'relate', 'relax', 'release',
  'relief', 'rely', 'remain', 'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat',
  'replace', 'reply', 'report', 'represent', 'require', 'rescue', 'research', 'respect', 'respond', 'rest',
  'result', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'right', 'ring',
  'rise', 'risk', 'river', 'road', 'roar', 'roast', 'rock', 'rocket', 'role', 'roll',
  'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'row', 'royal',
  'rub', 'rude', 'rug', 'rule', 'run', 'rural', 'rush', 'rust',
  // S
  'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'sat',
  'save', 'say', 'scale', 'scan', 'scarce', 'scene', 'school', 'science', 'score', 'scout',
  'scrap', 'screen', 'sea', 'seal', 'search', 'season', 'seat', 'second', 'secret', 'section',
  'secure', 'see', 'seed', 'seek', 'seem', 'select', 'sell', 'send', 'sense', 'sent',
  'sentence', 'separate', 'series', 'serious', 'serve', 'service', 'set', 'settle', 'seven', 'several',
  'shade', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep', 'sheet',
  'shelf', 'shell', 'shelter', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe',
  'shoot', 'shop', 'shore', 'short', 'should', 'shoulder', 'shout', 'show', 'shower', 'shut',
  'sick', 'side', 'sight', 'sign', 'signal', 'silence', 'silk', 'silly', 'silver', 'similar',
  'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'six',
  'size', 'skill', 'skin', 'skirt', 'sky', 'sleep', 'slice', 'slide', 'slight', 'slim',
  'slip', 'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake',
  'snap', 'snow', 'so', 'soap', 'soccer', 'social', 'sock', 'soft', 'soil', 'solar',
  'sold', 'soldier', 'solid', 'solve', 'some', 'son', 'song', 'soon', 'sorry', 'sort',
  'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'speak', 'special', 'speech',
  'speed', 'spell', 'spend', 'spice', 'spill', 'spin', 'spirit', 'split', 'spoke', 'sport',
  'spot', 'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stair', 'stand',
  'star', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel',
  'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir', 'stock', 'stomach',
  'stone', 'stood', 'stop', 'store', 'storm', 'story', 'stove', 'straight', 'strange', 'stream',
  'street', 'stress', 'stretch', 'strict', 'strike', 'string', 'strip', 'strong', 'struggle', 'student',
  'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'subtle', 'succeed', 'such', 'sudden',
  'suffer', 'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply', 'support', 'suppose',
  'sure', 'surface', 'surprise', 'surround', 'survey', 'survive', 'suspect', 'swallow', 'swear', 'sweat',
  'sweep', 'sweet', 'swim', 'swing', 'switch', 'symbol', 'system',
  // T
  'table', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'target', 'task',
  'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'technical', 'tell', 'temper', 'temple',
  'ten', 'tend', 'tennis', 'tent', 'term', 'terrible', 'test', 'text', 'than', 'thank',
  'that', 'the', 'their', 'them', 'theme', 'then', 'theory', 'there', 'these', 'they',
  'thick', 'thin', 'thing', 'think', 'third', 'thirty', 'this', 'those', 'though', 'thought',
  'thousand', 'thread', 'threat', 'three', 'throat', 'through', 'throw', 'thumb', 'thunder', 'thus',
  'ticket', 'tide', 'tie', 'tight', 'till', 'time', 'tin', 'tiny', 'tip', 'tired',
  'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'told', 'tomato', 'tomorrow',
  'tone', 'tongue', 'tonight', 'too', 'took', 'tool', 'tooth', 'top', 'topic', 'total',
  'touch', 'tough', 'tour', 'toward', 'towel', 'tower', 'town', 'toy', 'trace', 'track',
  'trade', 'traffic', 'trail', 'train', 'transfer', 'travel', 'treat', 'tree', 'trend', 'trial',
  'tribe', 'trick', 'trip', 'troop', 'trouble', 'truck', 'true', 'trunk', 'trust', 'truth',
  'try', 'tube', 'tune', 'turn', 'twelve', 'twenty', 'twice', 'twin', 'two', 'type',
  // U
  'ugly', 'umbrella', 'uncle', 'under', 'understand', 'unfair', 'uniform', 'union', 'unit', 'unite',
  'united', 'universe', 'university', 'unknown', 'unless', 'until', 'up', 'upon', 'upper', 'upset',
  'urban', 'urge', 'us', 'use', 'used', 'useful', 'user', 'usual', 'usually',
  // V
  'vacation', 'valid', 'valley', 'value', 'van', 'various', 'vary', 'vast', 'vegetable', 'vehicle',
  'vendor', 'venture', 'verb', 'very', 'vessel', 'veteran', 'via', 'victim', 'victory', 'video',
  'view', 'village', 'violin', 'virtual', 'virus', 'visible', 'vision', 'visit', 'visual', 'voice',
  'volume', 'vote',
  // W
  'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'war', 'warm', 'warn', 'wash',
  'waste', 'watch', 'water', 'wave', 'way', 'we', 'weak', 'wealth', 'wear', 'weather',
  'web', 'wedding', 'week', 'weigh', 'weird', 'welcome', 'well', 'west', 'wet', 'whale',
  'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whisper', 'white', 'who',
  'whole', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine',
  'wing', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without',
  'witness', 'wolf', 'woman', 'wonder', 'wood', 'wool', 'word', 'work', 'world', 'worry',
  'worth', 'would', 'wound', 'wrap', 'write', 'writer', 'wrong',
  // Y
  'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young', 'your',
  'youth',
  // Z
  'zero', 'zone', 'zoo',
];

// Fast lookup set, built once.
export const WORD_SET = new Set(WORDS);

/** True when `word` (any case) is a playable dictionary word of 3+ letters. */
export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word.toLowerCase());
}

/** All dictionary words starting with `letter` (lowercase), for hints. */
export function wordsStartingWith(letter) {
  const l = letter.toLowerCase();
  return WORDS.filter((w) => w.startsWith(l));
}

/** Points a word of `len` letters is worth before the chain multiplier. */
export function basePoints(len) {
  if (len <= 3) return 30;
  if (len === 4) return 60;
  if (len === 5) return 100;
  if (len === 6) return 150;
  if (len === 7) return 200;
  return 260 + 40 * (len - 8);
}
