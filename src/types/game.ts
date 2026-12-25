export type BinId = 'recycle' | 'organic' | 'general' | 'hazardous';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

export type TimeOption = 30 | 60 | 90;

export interface BinDefinition {
  id: BinId;
  colorName: string;
  label: string;
  shortLabel: string;
  description: string;
  examples: string;
  shortcut: string;
  primaryHex: string;
  darkHex: string;
  softBgClass: string;
  borderClass: string;
  textClass: string;
  buttonBgClass: string;
  buttonHoverClass: string;
  lidColor: string;
  bodyColor: string;
  accentColor: string;
}

export interface WasteItem {
  id: string;
  name: string;
  correctBin: BinId;
  tip: string;
  imageSrc?: string;
  illustrationKey:
    | 'plastic_bottle'
    | 'food_scraps'
    | 'paper_cardboard'
    | 'soda_can'
    | 'glass_bottle'
    | 'milk_carton'
    | 'fish_bone'
    | 'dry_leaves'
    | 'coffee_grounds'
    | 'egg_shell'
    | 'snack_bag'
    | 'foam_box'
    | 'plastic_cup_dirty'
    | 'used_tissue'
    | 'plastic_cutlery'
    | 'aa_battery'
    | 'spray_can'
    | 'light_bulb'
    | 'medicine_bottle'
    | 'cleaning_bottle';
}

export interface AnswerRecord {
  item: WasteItem;
  chosenBin: BinId;
  isCorrect: boolean;
}
