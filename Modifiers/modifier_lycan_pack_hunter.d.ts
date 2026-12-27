// AUTO-GENERATED - do not edit.
/**
 * Pack Hunter on Lycan and on each unit under his control: their attacks mark the enemies they
 * hit (`modifier_lycan_pack_hunter_marked`) and deal `bonus_damage` percent of their average
 * attack damage more per mark on the target, as physical damage their spell amplification raises.
 */
declare class modifier_lycan_pack_hunter extends Modifier {
	public get IsPurgable(): boolean
	/** `lifesteal` percent of what its parent's attacks and their bonus deal, as much off a creep. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
}
