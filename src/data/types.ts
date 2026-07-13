export type TableRow = Record<string, string>

export interface HandbookTable {
  headers: string[]
  rows: TableRow[]
}

export interface HandbookBlock {
  type: 'paragraph' | 'heading' | 'list' | 'rule' | 'callout' | 'table' | 'link-list'
  content?: string
  items?: string[]
  label?: string
  table?: HandbookTable
  links?: { label: string; url: string }[]
}

export interface HandbookSection {
  id: string
  number: number | string
  title: string
  category: 'core' | 'appendix' | 'intro'
  outcome: string
  blocks: HandbookBlock[]
}

export const LAYERS = [
  { name: 'Strategy', meaning: 'Decide which maps, heroes, weapons, ranges, and playstyles matter.', use: 'Seasonal planning and opportunity scoring.' },
  { name: 'Reconnaissance', meaning: 'Understand terrain, enemy patterns, loot distribution, engagement timing, and tactical gaps.', use: 'Required before any loadout is approved.' },
  { name: 'Production', meaning: 'Create optimized builds, combo routines, positioning guides, and supporting tactics.', use: 'Duelists, flex players, shot-callers, and support work from one brief.' },
  { name: 'Quality Control', meaning: 'Check mechanical execution, tactical usefulness, combo accuracy, system health, and compliance.', use: 'No loadout deploys without a documented review.' },
  { name: 'Measurement', meaning: 'Track placement, kills, damage, survival time, loot efficiency, and team coordination.', use: 'Decide whether to hold, improve, merge, retire, or counter-strat.' },
]

export const TRANSLATIONS = [
  { from: 'SEO / Search', to: 'Combat / Matchmaking', note: 'Algorithm becomes matchmaking and ranking systems.' },
  { from: 'Keywords', to: 'Heroes / Weapons', note: 'Each hero and weapon is a distinct market with its own meta.' },
  { from: 'Content', to: 'Combos / Strategies', note: 'Guides become combo chains and positioning playbooks.' },
  { from: 'Links', to: 'Synergies', note: 'Internal linking becomes team comp and combo chains.' },
  { from: 'Technical SEO', to: 'Mechanical Execution', note: 'Page speed becomes input latency and frame data.' },
  { from: 'E-E-A-T', to: 'M-E-A-T', note: 'Mastery, Experience, Authoritativeness, Technique.' },
  { from: 'SERP', to: 'Meta', note: 'Search results become current meta and pick/ban phase.' },
  { from: 'CTR', to: 'Engagement Rate', note: 'Click-through becomes pick priority and fight presence.' },
]

export const HERO_CLUSTERS = [
  { hero: 'Matari', role: 'Shadow', cluster: 'Stealth / Assassin' },
  { hero: 'Tarka Ji', role: 'Fire', cluster: 'Aggression / Duel' },
  { hero: 'Viper Ning', role: 'Control', cluster: 'Zone / Crowd Control' },
  { hero: 'Longsword', role: 'Weapon', cluster: 'Balanced / Melee' },
  { hero: 'Spear', role: 'Weapon', cluster: 'Range / Poke' },
  { hero: 'Dagger', role: 'Weapon', cluster: 'Burst / Assassin' },
]

export const MAPS = [
  { map: 'Holoroth', equivalent: 'High-competition meta with dense loot hotspots' },
  { map: 'Morus Isle', equivalent: 'Standard competitive environment' },
  { map: 'Celestial / Rank', equivalent: 'High-authority ranked ladder' },
]

export const MODES = [
  { mode: 'Battle Royale', equivalent: 'Unpredictable survival — adapt or die' },
  { mode: 'Ranked', equivalent: 'Structured, competitive, evidence-driven' },
  { mode: 'Bloodbath', equivalent: 'High-volume scrimmage and warmup' },
]
