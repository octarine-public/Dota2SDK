// AUTO-GENERATED - do not edit.
/** The Dark Carnival's Battle Hunger on an allied unit: it heals while it lasts. */
declare class modifier_axe_battle_hunger_dc extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `heal_per_second`, beyond its parent's regeneration. */
	public get HealPerSecond(): number
}
