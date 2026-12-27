// AUTO-GENERATED - do not edit.
declare class modifier_dawnbreaker_luminosity_attack_buff extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Her next attack spends it, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** `heal_pct` percent of what her charged attack deals, `allied_healing_pct` percent of that to a hero within `heal_radius`. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
	public get IsPurgable(): boolean
}
